"""Knowledge base for customer-support bots.

Two ways in, one index out:

* **Documents** — an agency pastes text (FAQ, policies, price list, scripts).
* **URL** — an agency points at their public knowledge base page; we fetch it, strip
  the markup, and index the text.

Retrieval uses SQLite FTS5 with BM25 ranking, which ships with the interpreter already
(the state database depends on it). No embedding service, no extra dependency, and it
works offline inside a tenant container. If quality demands vectors later, only
:func:`retrieve` has to change.
"""

from __future__ import annotations

import re
from html.parser import HTMLParser
from typing import Any, Dict, List, Optional, Tuple
from urllib.parse import urlparse

from plugins.whatsapp_bots import store

CHUNK_SIZE = 900
CHUNK_OVERLAP = 120
MAX_URL_BYTES = 2_000_000
MAX_CONTEXT_CHARS = 5000

_SKIP_TAGS = frozenset({"script", "style", "noscript", "svg", "head", "template", "iframe"})
_BLOCK_TAGS = frozenset({
    "p", "div", "br", "li", "tr", "td", "th", "section", "article", "header", "footer",
    "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "pre", "table", "ul", "ol",
})
_TOKEN_RE = re.compile(r"[^\W_]{2,}", re.UNICODE)


class _Extractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.parts: List[str] = []
        self.title = ""
        self._skip_depth = 0
        self._in_title = False

    def handle_starttag(self, tag: str, attrs) -> None:
        lowered = tag.lower()
        if lowered in _SKIP_TAGS:
            self._skip_depth += 1
            return
        if lowered == "title":
            self._in_title = True
        if lowered in _BLOCK_TAGS:
            self.parts.append("\n")

    def handle_endtag(self, tag: str) -> None:
        lowered = tag.lower()
        if lowered in _SKIP_TAGS:
            self._skip_depth = max(0, self._skip_depth - 1)
            return
        if lowered == "title":
            self._in_title = False
        if lowered in _BLOCK_TAGS:
            self.parts.append("\n")

    def handle_data(self, data: str) -> None:
        # ``title`` lives inside ``head``, which is a skip tag — read it before the
        # skip gate or every page would fall back to its hostname for a title.
        if self._in_title:
            self.title += data
            return
        if self._skip_depth:
            return
        if data and data.strip():
            self.parts.append(data)


def html_to_text(markup: str) -> Tuple[str, str]:
    """Return ``(title, text)`` from an HTML document."""
    parser = _Extractor()
    try:
        parser.feed(markup or "")
        parser.close()
    except Exception:
        return "", _normalise(markup or "")
    return _normalise(parser.title), _normalise("".join(parser.parts))


def _normalise(text: str) -> str:
    text = (text or "").replace("\r\n", "\n").replace("\r", "\n")
    text = re.sub(r"[ \t\u00a0]+", " ", text)
    text = re.sub(r" *\n *", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def _units(text: str) -> List[str]:
    """Paragraphs, then sentences, as packing units."""
    units: List[str] = []
    for paragraph in re.split(r"\n\s*\n", text):
        paragraph = paragraph.strip()
        if not paragraph:
            continue
        if len(paragraph) <= CHUNK_SIZE:
            units.append(paragraph)
            continue
        for sentence in re.split(r"(?<=[.!?])\s+", paragraph):
            sentence = sentence.strip()
            if sentence:
                units.append(sentence)
    return units


def chunk_text(text: str, *, size: int = CHUNK_SIZE, overlap: int = CHUNK_OVERLAP) -> List[str]:
    """Pack units into ~``size``-character chunks with a small overlap."""
    text = _normalise(text)
    if not text:
        return []
    chunks: List[str] = []
    current = ""
    for unit in _units(text):
        if len(unit) > size:
            # A single monster sentence: hard-split it rather than dropping it.
            for start in range(0, len(unit), size - overlap):
                piece = unit[start:start + size].strip()
                if piece:
                    chunks.append(piece)
            current = ""
            continue
        if not current:
            current = unit
        elif len(current) + len(unit) + 1 <= size:
            current = f"{current}\n{unit}"
        else:
            chunks.append(current)
            tail = current[-overlap:] if overlap else ""
            current = f"{tail}\n{unit}".strip() if tail else unit
    if current.strip():
        chunks.append(current.strip())
    return chunks


def _match_query(query: str, limit_tokens: int = 12) -> str:
    """Turn free text into a safe FTS5 MATCH expression."""
    tokens = _TOKEN_RE.findall((query or "").lower())
    seen: List[str] = []
    for token in tokens:
        if token not in seen:
            seen.append(token)
        if len(seen) >= limit_tokens:
            break
    if not seen:
        return ""
    return " OR ".join(f'"{token}"' for token in seen)


def retrieve(bot_id: str, query: str, limit: int = 4) -> List[Dict[str, Any]]:
    return store.search_chunks(bot_id, _match_query(query), limit=limit)


def format_context(hits: List[Dict[str, Any]], *, max_chars: int = MAX_CONTEXT_CHARS) -> str:
    if not hits:
        return ""
    blocks: List[str] = []
    used = 0
    for index, hit in enumerate(hits, start=1):
        text = _normalise(str(hit.get("text") or ""))
        if not text:
            continue
        remaining = max_chars - used
        if remaining <= 0:
            break
        excerpt = text[:remaining]
        blocks.append(f"[{index}] {excerpt}")
        used += len(excerpt)
    return "\n\n".join(blocks)


# ----------------------------------------------------------------------- ingestion


async def fetch_url(url: str, *, timeout: float = 25.0) -> Tuple[str, str]:
    """Fetch a public page and return ``(title, text)``."""
    import httpx

    parsed = urlparse(url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError("Knowledge base URL must start with http:// or https://")
    headers = {
        "User-Agent": "MinervaWhatsAppBots/1.0 (+https://abbble.co.za)",
        "Accept": "text/html,application/xhtml+xml,text/plain;q=0.9,*/*;q=0.1",
    }
    async with httpx.AsyncClient(
        timeout=httpx.Timeout(timeout, connect=10.0), follow_redirects=True
    ) as client:
        response = await client.get(url, headers=headers)
    if response.status_code >= 400:
        raise ValueError(f"Knowledge base URL returned HTTP {response.status_code}")
    body = response.content
    if len(body) > MAX_URL_BYTES:
        raise ValueError(
            f"Knowledge base page is {len(body) // 1024} KB; the limit is "
            f"{MAX_URL_BYTES // 1024} KB. Split it into smaller pages."
        )
    content_type = (response.headers.get("content-type") or "").lower()
    if "text/plain" in content_type:
        return parsed.netloc, _normalise(response.text)
    if "html" not in content_type and "xml" not in content_type:
        raise ValueError(
            f"Knowledge base URL served '{content_type or 'unknown'}'; expected an HTML page."
        )
    title, text = html_to_text(response.text)
    return (title or parsed.netloc), text


def ingest_text(
    *, bot_id: str, title: str, content: str, kind: str = "text", source_url: str = "",
) -> Dict[str, Any]:
    chunks = chunk_text(content)
    if not chunks:
        raise ValueError("Nothing to index — the document is empty after cleaning.")
    return store.add_document(
        bot_id=bot_id, title=title or "Untitled", content=content, kind=kind,
        source_url=source_url, chunks=chunks,
    )


async def ingest_url(*, bot_id: str, url: str) -> Dict[str, Any]:
    title, text = await fetch_url(url)
    if len(text) < 40:
        raise ValueError(
            "That page produced almost no text (it may be JavaScript-rendered). "
            "Paste the content as a document instead."
        )
    return ingest_text(
        bot_id=bot_id, title=title, content=text, kind="url", source_url=url
    )
