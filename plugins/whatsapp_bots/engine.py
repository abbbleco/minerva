"""Grounded reply generation for customer-support bots.

The model never answers from general knowledge about the business: the system prompt
carries the retrieved knowledge-base excerpts and an explicit instruction to hand off
when they don't cover the question. That is the difference between a support bot and a
chatbot that invents a refund policy.
"""

from __future__ import annotations

import logging
import re
from typing import Any, Dict, List, Optional, Tuple

log = logging.getLogger(__name__)

HANDOFF_MARKER = "[[handoff]]"
MAX_REPLY_CHARS = 3500
_MAX_HISTORY_TURNS = 8

_DEFAULT_PERSONA = (
    "You are {name}, the customer support assistant for {business} on WhatsApp.\n"
    "You are talking to a real customer. Be warm, brief and useful — this is a chat, "
    "not an email. Two or three short paragraphs at most, and no headings.\n"
)

_RULES = (
    "\nRules:\n"
    "- Answer ONLY from the business knowledge below. Never invent prices, policies, "
    "delivery times, availability or contact details.\n"
    "- If the knowledge does not cover the question, say plainly that you don't have "
    "that detail and offer to connect them with a human. End that reply with "
    f"{HANDOFF_MARKER}\n"
    "- Reply in the customer's language.\n"
    "- Plain text only: no markdown headings, no tables, no code fences. Use *single "
    "asterisks* for emphasis if you must.\n"
    "- Never mention that you are an AI, a model, or that you searched a knowledge base.\n"
)


class ReplyError(RuntimeError):
    """The model call failed; the webhook logs it and stays silent to the customer."""


def _clean(text: str) -> str:
    text = (text or "").strip()
    text = re.sub(r"^```[a-zA-Z0-9_-]*\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    text = re.sub(r"\*\*(.+?)\*\*", r"*\1*", text)
    text = re.sub(r"(?m)^#{1,6}\s*", "", text)
    text = re.sub(r"(?m)^[-*]\s+", "• ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def build_messages(
    bot: Dict[str, Any], *, hits: List[Dict[str, Any]], history: List[Dict[str, str]],
    user_text: str, kb_context: str,
) -> List[Dict[str, str]]:
    business = (bot.get("business_name") or bot.get("name") or "the business").strip()
    persona = (bot.get("system_prompt") or "").strip() or _DEFAULT_PERSONA.format(
        name=bot.get("name") or "the assistant", business=business
    )
    if kb_context:
        knowledge = (
            "\nBusiness knowledge (retrieved for this question):\n"
            f"{kb_context}\n"
        )
    elif (bot.get("kb_mode") or "none") == "none":
        knowledge = (
            "\nNo business knowledge base is configured. Answer general questions "
            "helpfully, but do not state specific prices, policies or availability — "
            f"offer a human handoff instead and end with {HANDOFF_MARKER}\n"
        )
    else:
        knowledge = (
            "\nThe business knowledge base has no entry matching this question. Do not "
            "guess. Tell the customer you don't have that detail and offer to connect "
            f"them with the team. End with {HANDOFF_MARKER}\n"
        )

    system = f"{persona}{knowledge}{_RULES}"
    messages: List[Dict[str, str]] = [{"role": "system", "content": system}]
    for turn in (history or [])[-_MAX_HISTORY_TURNS:]:
        role = turn.get("role")
        content = (turn.get("content") or "").strip()
        if role in ("user", "assistant") and content:
            messages.append({"role": role, "content": content})
    messages.append({"role": "user", "content": user_text})
    return messages


def generate_reply(
    bot: Dict[str, Any], *, user_text: str, history: Optional[List[Dict[str, str]]] = None,
    hits: Optional[List[Dict[str, Any]]] = None, kb_context: str = "",
) -> Tuple[str, bool]:
    """Return ``(reply_text, wants_handoff)``. Raises :class:`ReplyError` on failure."""
    try:
        from agent.auxiliary_client import call_llm, extract_content_or_reasoning
    except Exception as exc:  # pragma: no cover - core import failure
        raise ReplyError(f"Model client unavailable: {exc}") from exc

    messages = build_messages(
        bot, hits=hits or [], history=history or [], user_text=user_text,
        kb_context=kb_context,
    )
    try:
        response = call_llm(
            messages=messages,
            temperature=0.2,
            max_tokens=700,
            timeout=90.0,
        )
    except Exception as exc:
        raise ReplyError(str(exc)) from exc

    raw = _clean(extract_content_or_reasoning(response) or "")
    handoff = HANDOFF_MARKER in raw
    text = raw.replace(HANDOFF_MARKER, "").strip()

    greeting = (bot.get("greeting") or "").strip()
    if greeting and not history:
        text = f"{greeting}\n\n{text}" if text else greeting
    if not text:
        raise ReplyError("The model returned an empty reply.")
    return text, handoff


def split_for_whatsapp(text: str, limit: int = MAX_REPLY_CHARS) -> List[str]:
    """WhatsApp text bodies cap at 4096 chars; split on paragraph boundaries."""
    text = (text or "").strip()
    if len(text) <= limit:
        return [text] if text else []
    parts: List[str] = []
    remaining = text
    while remaining:
        if len(remaining) <= limit:
            parts.append(remaining.strip())
            break
        window = remaining[:limit]
        cut = max(window.rfind("\n\n"), window.rfind(". "), window.rfind("\n"))
        if cut < limit // 2:
            cut = limit
        parts.append(remaining[:cut].strip())
        remaining = remaining[cut:].strip()
    return [part for part in parts if part]
