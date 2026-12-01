"""SQLite storage for WhatsApp bots.

One database per profile home (``<HERMES_HOME>/whatsapp_bots/bots.db``) so a
multi-profile host keeps tenants apart the same way every other piece of Minerva
state does. Credential columns hold Fernet ciphertext from
:mod:`plugins.whatsapp_bots.secrets` — never a plaintext token.

Every helper is synchronous and opens its own short-lived connection, which is the
cheapest correct option here: the dashboard runs handlers in a threadpool, the
webhook runs DB work via ``asyncio.to_thread``, and SQLite in WAL mode handles the
concurrency without a shared connection to babysit.
"""

from __future__ import annotations

import json
import os
import sqlite3
import time
import uuid
from contextlib import contextmanager
from pathlib import Path
from typing import Any, Dict, Iterable, Iterator, List, Optional

_SCHEMA = """
CREATE TABLE IF NOT EXISTS bots (
    id                TEXT PRIMARY KEY,
    name              TEXT NOT NULL,
    agency_id         TEXT NOT NULL DEFAULT '',
    phone_number_id   TEXT NOT NULL DEFAULT '',
    waba_id           TEXT NOT NULL DEFAULT '',
    display_phone     TEXT NOT NULL DEFAULT '',
    business_name     TEXT NOT NULL DEFAULT '',
    business_id       TEXT NOT NULL DEFAULT '',
    token_enc         TEXT NOT NULL DEFAULT '',
    app_secret_enc    TEXT NOT NULL DEFAULT '',
    verify_token      TEXT NOT NULL DEFAULT '',
    status            TEXT NOT NULL DEFAULT 'pending',
    onboarding_status TEXT NOT NULL DEFAULT 'pending',
    partner_mode      TEXT NOT NULL DEFAULT '',
    coexistence       INTEGER NOT NULL DEFAULT 0,
    registered_at     REAL NOT NULL DEFAULT 0,
    token_expires_at  REAL NOT NULL DEFAULT 0,
    registration_pin_enc TEXT NOT NULL DEFAULT '',
    data_localization_region TEXT NOT NULL DEFAULT '',
    last_account_event TEXT NOT NULL DEFAULT '',
    last_account_event_at REAL NOT NULL DEFAULT 0,
    kb_mode           TEXT NOT NULL DEFAULT 'none',
    kb_url            TEXT NOT NULL DEFAULT '',
    system_prompt     TEXT NOT NULL DEFAULT '',
    greeting          TEXT NOT NULL DEFAULT '',
    handoff_keywords  TEXT NOT NULL DEFAULT '',
    created_at        REAL NOT NULL DEFAULT 0,
    updated_at        REAL NOT NULL DEFAULT 0
);
CREATE UNIQUE INDEX IF NOT EXISTS bots_phone_number_id
    ON bots (phone_number_id) WHERE phone_number_id <> '';
CREATE INDEX IF NOT EXISTS bots_agency ON bots (agency_id);

CREATE TABLE IF NOT EXISTS onboarding_events (
    id          TEXT PRIMARY KEY,
    bot_id      TEXT NOT NULL DEFAULT '',
    stage       TEXT NOT NULL,
    status      TEXT NOT NULL,
    detail      TEXT NOT NULL DEFAULT '',
    created_at  REAL NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS onboarding_events_bot ON onboarding_events (bot_id, created_at DESC);

CREATE TABLE IF NOT EXISTS data_deletion_requests (
    code        TEXT PRIMARY KEY,
    fb_user_id  TEXT NOT NULL DEFAULT '',
    status      TEXT NOT NULL DEFAULT 'completed',
    note        TEXT NOT NULL DEFAULT '',
    created_at  REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS kb_documents (
    id          TEXT PRIMARY KEY,
    bot_id      TEXT NOT NULL,
    kind        TEXT NOT NULL DEFAULT 'text',
    title       TEXT NOT NULL DEFAULT '',
    source_url  TEXT NOT NULL DEFAULT '',
    content     TEXT NOT NULL DEFAULT '',
    char_count  INTEGER NOT NULL DEFAULT 0,
    fetched_at  REAL NOT NULL DEFAULT 0,
    created_at  REAL NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS kb_documents_bot ON kb_documents (bot_id);

CREATE VIRTUAL TABLE IF NOT EXISTS kb_chunks USING fts5(
    bot_id UNINDEXED,
    doc_id UNINDEXED,
    ord    UNINDEXED,
    text,
    tokenize = 'unicode61'
);

CREATE TABLE IF NOT EXISTS messages (
    id              TEXT PRIMARY KEY,
    bot_id          TEXT NOT NULL,
    wa_id           TEXT NOT NULL DEFAULT '',
    direction       TEXT NOT NULL DEFAULT 'in',
    body            TEXT NOT NULL DEFAULT '',
    status          TEXT NOT NULL DEFAULT '',
    meta_message_id TEXT NOT NULL DEFAULT '',
    status_rank     INTEGER NOT NULL DEFAULT 0,
    pricing_category TEXT NOT NULL DEFAULT '',
    pricing_type    TEXT NOT NULL DEFAULT '',
    pricing_subtype TEXT NOT NULL DEFAULT '',
    pricing_model   TEXT NOT NULL DEFAULT '',
    pricing_counted INTEGER NOT NULL DEFAULT 0,
    created_at      REAL NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS messages_bot_created ON messages (bot_id, created_at DESC);
CREATE UNIQUE INDEX IF NOT EXISTS messages_dedupe
    ON messages (bot_id, meta_message_id) WHERE meta_message_id <> '';

-- Delivered-message usage per bot/month, classified the way Meta bills it.
-- ``pricing_type`` is ``regular`` (billable), ``free_customer_service`` (+ subtype
-- ``free_tier``/``paid_exempt``), ``free_entry_point``, or ``unknown`` when a delivery
-- arrived without a pricing object.
CREATE TABLE IF NOT EXISTS usage_counters (
    bot_id       TEXT NOT NULL,
    period       TEXT NOT NULL,
    category     TEXT NOT NULL DEFAULT '',
    pricing_type TEXT NOT NULL DEFAULT '',
    subtype      TEXT NOT NULL DEFAULT '',
    messages     INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (bot_id, period, category, pricing_type, subtype)
);

CREATE TABLE IF NOT EXISTS onboarding (
    state       TEXT PRIMARY KEY,
    agency_id   TEXT NOT NULL DEFAULT '',
    payload     TEXT NOT NULL DEFAULT '{}',
    created_at  REAL NOT NULL DEFAULT 0
);
"""

BOT_COLUMNS = (
    "name", "agency_id", "phone_number_id", "waba_id", "display_phone", "business_name",
    "business_id", "token_enc", "app_secret_enc", "verify_token", "status",
    "onboarding_status", "partner_mode", "coexistence", "registered_at",
    "token_expires_at", "registration_pin_enc", "data_localization_region",
    "last_account_event", "last_account_event_at",
    "kb_mode", "kb_url", "system_prompt", "greeting", "handoff_keywords", "updated_at",
)

# Columns stored as REAL/INTEGER. A text default ("") in one of these would make later
# arithmetic raise, so they get 0 instead.
_NUMERIC_COLUMNS = frozenset({
    "coexistence", "registered_at", "token_expires_at", "last_account_event_at",
})

# Columns added after the first release. ``CREATE TABLE IF NOT EXISTS`` never alters an
# existing table, so ``init_db`` adds whatever is missing (idempotent, additive only).
_ADDED_COLUMNS = {
    "business_id": "TEXT NOT NULL DEFAULT ''",
    "onboarding_status": "TEXT NOT NULL DEFAULT 'pending'",
    "partner_mode": "TEXT NOT NULL DEFAULT ''",
    "coexistence": "INTEGER NOT NULL DEFAULT 0",
    "registered_at": "REAL NOT NULL DEFAULT 0",
    "token_expires_at": "REAL NOT NULL DEFAULT 0",
    "registration_pin_enc": "TEXT NOT NULL DEFAULT ''",
    "data_localization_region": "TEXT NOT NULL DEFAULT ''",
    "last_account_event": "TEXT NOT NULL DEFAULT ''",
    "last_account_event_at": "REAL NOT NULL DEFAULT 0",
}

_MESSAGE_ADDED_COLUMNS = {
    "status_rank": "INTEGER NOT NULL DEFAULT 0",
    "pricing_category": "TEXT NOT NULL DEFAULT ''",
    "pricing_type": "TEXT NOT NULL DEFAULT ''",
    "pricing_subtype": "TEXT NOT NULL DEFAULT ''",
    "pricing_model": "TEXT NOT NULL DEFAULT ''",
    "pricing_counted": "INTEGER NOT NULL DEFAULT 0",
}

# Meta's status ladder. Statuses can arrive out of order (read before delivered on a
# retried batch), so the stored status only ever moves forward.
_STATUS_RANK = {"sent": 1, "delivered": 2, "read": 3, "failed": 4}

_initialised: set = set()


def db_path() -> Path:
    """``WHATSAPP_BOTS_DB`` pins the file; otherwise ``<HERMES_HOME>/whatsapp_bots/bots.db``."""
    pinned = (os.environ.get("WHATSAPP_BOTS_DB") or "").strip()
    if pinned:
        return Path(os.path.expanduser(pinned))
    from hermes_constants import get_hermes_home

    return get_hermes_home() / "whatsapp_bots" / "bots.db"


@contextmanager
def _connect() -> Iterator[sqlite3.Connection]:
    path = db_path()
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = sqlite3.connect(str(path), timeout=30.0)
    conn.row_factory = sqlite3.Row
    try:
        conn.execute("PRAGMA journal_mode=WAL")
        conn.execute("PRAGMA foreign_keys=ON")
        conn.execute("PRAGMA busy_timeout=30000")
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def _add_missing_columns(conn: sqlite3.Connection, table: str, columns: Dict[str, str]) -> None:
    existing = {
        row["name"] for row in conn.execute(f"PRAGMA table_info({table})").fetchall()
    }
    for column, ddl in columns.items():
        if column not in existing:
            conn.execute(f"ALTER TABLE {table} ADD COLUMN {column} {ddl}")


def _apply_column_migrations(conn: sqlite3.Connection) -> None:
    """Add columns introduced after a database was first created."""
    _add_missing_columns(conn, "bots", _ADDED_COLUMNS)
    _add_missing_columns(conn, "messages", _MESSAGE_ADDED_COLUMNS)


def init_db() -> None:
    """Create the schema once per process. Safe to call from every entry point."""
    key = str(db_path())
    if key in _initialised:
        return
    with _connect() as conn:
        conn.executescript(_SCHEMA)
        _apply_column_migrations(conn)
    _initialised.add(key)


def _row(row: Optional[sqlite3.Row]) -> Optional[Dict[str, Any]]:
    return dict(row) if row is not None else None


def _now() -> float:
    return time.time()


# --------------------------------------------------------------------------- bots


def create_bot(**fields: Any) -> Dict[str, Any]:
    init_db()
    bot_id = str(fields.pop("id", "") or uuid.uuid4())
    now = _now()
    values = {
        column: fields.get(column, 0 if column in _NUMERIC_COLUMNS else "")
        for column in BOT_COLUMNS
    }
    for column, fallback in (
        ("status", "pending"), ("kb_mode", "none"), ("updated_at", now),
        ("onboarding_status", "pending"),
    ):
        if not values.get(column):
            values[column] = fallback
    values["updated_at"] = now
    columns = ["id", *BOT_COLUMNS, "created_at"]
    placeholders = ", ".join("?" for _ in columns)
    with _connect() as conn:
        conn.execute(
            f"INSERT INTO bots ({', '.join(columns)}) VALUES ({placeholders})",
            (bot_id, *[values[c] for c in BOT_COLUMNS], now),
        )
    return get_bot(bot_id) or {}


def update_bot(bot_id: str, **fields: Any) -> Optional[Dict[str, Any]]:
    init_db()
    updates = {k: v for k, v in fields.items() if k in BOT_COLUMNS}
    if not updates:
        return get_bot(bot_id)
    updates["updated_at"] = _now()
    assignments = ", ".join(f"{column} = ?" for column in updates)
    with _connect() as conn:
        conn.execute(
            f"UPDATE bots SET {assignments} WHERE id = ?",
            (*updates.values(), bot_id),
        )
    return get_bot(bot_id)


def delete_bot(bot_id: str) -> bool:
    init_db()
    with _connect() as conn:
        cursor = conn.execute("DELETE FROM bots WHERE id = ?", (bot_id,))
        conn.execute("DELETE FROM kb_documents WHERE bot_id = ?", (bot_id,))
        conn.execute("DELETE FROM kb_chunks WHERE bot_id = ?", (bot_id,))
        conn.execute("DELETE FROM messages WHERE bot_id = ?", (bot_id,))
    return cursor.rowcount > 0


def get_bot(bot_id: str) -> Optional[Dict[str, Any]]:
    init_db()
    with _connect() as conn:
        return _row(conn.execute("SELECT * FROM bots WHERE id = ?", (bot_id,)).fetchone())


def get_bot_by_phone(phone_number_id: str) -> Optional[Dict[str, Any]]:
    if not phone_number_id:
        return None
    init_db()
    with _connect() as conn:
        return _row(
            conn.execute(
                "SELECT * FROM bots WHERE phone_number_id = ?", (phone_number_id,)
            ).fetchone()
        )


def get_bot_by_waba(waba_id: str) -> Optional[Dict[str, Any]]:
    """Resolve a tenant from an ``account_update`` webhook, which carries only the
    Messaging account id (``entry[].id``)."""
    if not waba_id:
        return None
    init_db()
    with _connect() as conn:
        return _row(
            conn.execute(
                "SELECT * FROM bots WHERE waba_id = ? ORDER BY created_at LIMIT 1",
                (waba_id,),
            ).fetchone()
        )


def list_bots(agency_id: Optional[str] = None) -> List[Dict[str, Any]]:
    init_db()
    with _connect() as conn:
        if agency_id:
            rows = conn.execute(
                "SELECT * FROM bots WHERE agency_id = ? ORDER BY created_at DESC",
                (agency_id,),
            ).fetchall()
        else:
            rows = conn.execute("SELECT * FROM bots ORDER BY created_at DESC").fetchall()
    return [dict(row) for row in rows]


def count_bots() -> int:
    init_db()
    with _connect() as conn:
        return int(conn.execute("SELECT COUNT(*) FROM bots").fetchone()[0])


# ----------------------------------------------------------------- knowledge base


def add_document(
    *, bot_id: str, title: str, content: str, kind: str = "text",
    source_url: str = "", chunks: Optional[Iterable[str]] = None,
) -> Dict[str, Any]:
    init_db()
    doc_id = str(uuid.uuid4())
    now = _now()
    chunk_list = [c for c in (chunks or []) if (c or "").strip()]
    with _connect() as conn:
        conn.execute(
            "INSERT INTO kb_documents "
            "(id, bot_id, kind, title, source_url, content, char_count, fetched_at, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
            (doc_id, bot_id, kind, title, source_url, content, len(content), now, now),
        )
        if chunk_list:
            conn.executemany(
                "INSERT INTO kb_chunks (bot_id, doc_id, ord, text) VALUES (?, ?, ?, ?)",
                [(bot_id, doc_id, index, chunk) for index, chunk in enumerate(chunk_list)],
            )
    return {
        "id": doc_id, "bot_id": bot_id, "kind": kind, "title": title,
        "source_url": source_url, "char_count": len(content), "chunks": len(chunk_list),
        "created_at": now,
    }


def list_documents(bot_id: str) -> List[Dict[str, Any]]:
    init_db()
    with _connect() as conn:
        rows = conn.execute(
            "SELECT id, bot_id, kind, title, source_url, char_count, fetched_at, created_at "
            "FROM kb_documents WHERE bot_id = ? ORDER BY created_at DESC",
            (bot_id,),
        ).fetchall()
    return [dict(row) for row in rows]


def delete_document(bot_id: str, doc_id: str) -> bool:
    init_db()
    with _connect() as conn:
        cursor = conn.execute(
            "DELETE FROM kb_documents WHERE bot_id = ? AND id = ?", (bot_id, doc_id)
        )
        conn.execute(
            "DELETE FROM kb_chunks WHERE bot_id = ? AND doc_id = ?", (bot_id, doc_id)
        )
    return cursor.rowcount > 0


def document_stats(bot_id: str) -> Dict[str, int]:
    init_db()
    with _connect() as conn:
        docs = int(
            conn.execute(
                "SELECT COUNT(*) FROM kb_documents WHERE bot_id = ?", (bot_id,)
            ).fetchone()[0]
        )
        chunks = int(
            conn.execute(
                "SELECT COUNT(*) FROM kb_chunks WHERE bot_id = ?", (bot_id,)
            ).fetchone()[0]
        )
    return {"documents": docs, "chunks": chunks}


def search_chunks(bot_id: str, match_query: str, limit: int = 4) -> List[Dict[str, Any]]:
    """FTS5 BM25 search restricted to one bot. ``match_query`` must be pre-sanitised."""
    if not match_query.strip():
        return []
    init_db()
    with _connect() as conn:
        try:
            rows = conn.execute(
                "SELECT doc_id, text, bm25(kb_chunks) AS score FROM kb_chunks "
                "WHERE kb_chunks MATCH ? AND bot_id = ? ORDER BY score LIMIT ?",
                (match_query, bot_id, int(limit)),
            ).fetchall()
        except sqlite3.OperationalError:
            return []
    return [dict(row) for row in rows]


# ----------------------------------------------------------------------- messages


def record_message(
    *, bot_id: str, wa_id: str, direction: str, body: str,
    status: str = "", meta_message_id: str = "",
) -> bool:
    """Insert one message. Returns False when ``meta_message_id`` was already stored.

    Meta retries webhooks aggressively; the partial unique index makes the retry a
    no-op instead of a second reply to the customer.
    """
    init_db()
    with _connect() as conn:
        cursor = conn.execute(
            "INSERT OR IGNORE INTO messages "
            "(id, bot_id, wa_id, direction, body, status, meta_message_id, created_at) "
            "VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            (
                str(uuid.uuid4()), bot_id, wa_id, direction, body, status,
                meta_message_id, _now(),
            ),
        )
    return cursor.rowcount > 0


def update_message_status(bot_id: str, meta_message_id: str, status: str) -> bool:
    """Apply a delivery/read status from a webhook ``statuses`` entry."""
    if not meta_message_id or not status:
        return False
    init_db()
    with _connect() as conn:
        cursor = conn.execute(
            "UPDATE messages SET status = ? WHERE bot_id = ? AND meta_message_id = ?",
            (status, bot_id, meta_message_id),
        )
    return cursor.rowcount > 0


def current_period() -> str:
    """Billing period key (UTC month). Meta resets its free tier in the Messaging
    account's timezone; UTC is the approximation until an offset is configured."""
    return time.strftime("%Y-%m", time.gmtime())


def apply_status(
    bot_id: str, meta_message_id: str, status: str,
    pricing: Optional[Dict[str, Any]] = None,
) -> Optional[Dict[str, str]]:
    """Record a delivery status plus its pricing, and count the delivery exactly once.

    Meta attaches ``pricing`` to only ONE of the ``sent`` / ``delivered`` / ``read``
    webhooks for a message, so the object is persisted whenever it appears and the usage
    counter is incremented on the first delivered/read we observe. Counting on delivery
    (not send) matches Meta's rule that only delivered messages are charged.
    """
    if not meta_message_id or not status:
        return None
    init_db()
    record = pricing if isinstance(pricing, dict) else {}
    category = str(record.get("category") or "")
    pricing_type = str(record.get("type") or "")
    subtype = str(record.get("subtype") or "")
    model = str(record.get("pricing_model") or "")

    with _connect() as conn:
        row = conn.execute(
            "SELECT * FROM messages WHERE bot_id = ? AND meta_message_id = ?",
            (bot_id, meta_message_id),
        ).fetchone()
        if row is None:
            return None
        row = dict(row)

        rank = max(int(row.get("status_rank") or 0), _STATUS_RANK.get(status, 0))
        stored_category = row.get("pricing_category") or category
        stored_type = row.get("pricing_type") or pricing_type
        stored_subtype = row.get("pricing_subtype") or subtype
        stored_model = row.get("pricing_model") or model
        counted = int(row.get("pricing_counted") or 0)

        bucket: Optional[Dict[str, str]] = None
        if not counted and rank >= _STATUS_RANK["delivered"]:
            bucket = {
                "category": stored_category or "unknown",
                "pricing_type": stored_type or "unknown",
                "subtype": stored_subtype,
            }
            conn.execute(
                "INSERT INTO usage_counters "
                "(bot_id, period, category, pricing_type, subtype, messages) "
                "VALUES (?, ?, ?, ?, ?, 1) "
                "ON CONFLICT(bot_id, period, category, pricing_type, subtype) "
                "DO UPDATE SET messages = messages + 1",
                (
                    bot_id, current_period(), bucket["category"],
                    bucket["pricing_type"], bucket["subtype"],
                ),
            )
            counted = 1

        new_status = status if _STATUS_RANK.get(status, 0) >= int(
            row.get("status_rank") or 0
        ) else (row.get("status") or status)
        conn.execute(
            "UPDATE messages SET status = ?, status_rank = ?, pricing_category = ?, "
            "pricing_type = ?, pricing_subtype = ?, pricing_model = ?, pricing_counted = ? "
            "WHERE id = ?",
            (
                new_status, rank, stored_category, stored_type, stored_subtype,
                stored_model, counted, row["id"],
            ),
        )
    return bucket


def usage_for_bot(bot_id: str, period: Optional[str] = None) -> Dict[str, Any]:
    period = period or current_period()
    init_db()
    with _connect() as conn:
        rows = conn.execute(
            "SELECT category, pricing_type, subtype, messages FROM usage_counters "
            "WHERE bot_id = ? AND period = ? ORDER BY messages DESC",
            (bot_id, period),
        ).fetchall()
    return {"period": period, "buckets": [dict(row) for row in rows]}


def usage_summary(
    period: Optional[str] = None, agency_id: Optional[str] = None,
) -> Dict[str, Any]:
    period = period or current_period()
    init_db()
    with _connect() as conn:
        if agency_id:
            rows = conn.execute(
                "SELECT u.category, u.pricing_type, u.subtype, SUM(u.messages) AS messages "
                "FROM usage_counters u JOIN bots b ON b.id = u.bot_id "
                "WHERE u.period = ? AND b.agency_id = ? "
                "GROUP BY u.category, u.pricing_type, u.subtype "
                "ORDER BY messages DESC",
                (period, agency_id),
            ).fetchall()
        else:
            rows = conn.execute(
                "SELECT category, pricing_type, subtype, SUM(messages) AS messages "
                "FROM usage_counters WHERE period = ? "
                "GROUP BY category, pricing_type, subtype ORDER BY messages DESC",
                (period,),
            ).fetchall()
    return {"period": period, "buckets": [dict(row) for row in rows]}


def list_messages(bot_id: str, limit: int = 50) -> List[Dict[str, Any]]:
    init_db()
    with _connect() as conn:
        rows = conn.execute(
            "SELECT * FROM messages WHERE bot_id = ? ORDER BY created_at DESC LIMIT ?",
            (bot_id, int(limit)),
        ).fetchall()
    return [dict(row) for row in rows]


def recent_conversation(bot_id: str, wa_id: str, limit: int = 8) -> List[Dict[str, str]]:
    """Oldest-first ``[{role, content}]`` for prompt context."""
    init_db()
    with _connect() as conn:
        rows = conn.execute(
            "SELECT direction, body FROM messages "
            "WHERE bot_id = ? AND wa_id = ? ORDER BY created_at DESC LIMIT ?",
            (bot_id, wa_id, int(limit)),
        ).fetchall()
    conversation = [
        {"role": "user" if row["direction"] == "in" else "assistant", "content": row["body"]}
        for row in reversed(rows)
    ]
    return [turn for turn in conversation if turn["content"].strip()]


# --------------------------------------------------------------------- onboarding


def create_onboarding(agency_id: str, payload: Optional[Dict[str, Any]] = None) -> str:
    init_db()
    state = uuid.uuid4().hex
    with _connect() as conn:
        conn.execute(
            "INSERT INTO onboarding (state, agency_id, payload, created_at) VALUES (?, ?, ?, ?)",
            (state, agency_id, json.dumps(payload or {}), _now()),
        )
    return state


def pop_onboarding(state: str, max_age_seconds: float = 3600.0) -> Optional[Dict[str, Any]]:
    """Consume a one-time signup state. Returns None when missing or expired."""
    if not state:
        return None
    init_db()
    with _connect() as conn:
        row = conn.execute("SELECT * FROM onboarding WHERE state = ?", (state,)).fetchone()
        if row is None:
            return None
        conn.execute("DELETE FROM onboarding WHERE state = ?", (state,))
    record = dict(row)
    if _now() - float(record.get("created_at") or 0) > max_age_seconds:
        return None
    try:
        record["payload"] = json.loads(record.get("payload") or "{}")
    except ValueError:
        record["payload"] = {}
    return record


def purge_onboarding(max_age_seconds: float = 86400.0) -> int:
    init_db()
    with _connect() as conn:
        cursor = conn.execute(
            "DELETE FROM onboarding WHERE created_at < ?", (_now() - max_age_seconds,)
        )
    return cursor.rowcount


# -------------------------------------------------------------------- audit trail


def add_event(bot_id: str, stage: str, status: str, detail: str = "") -> None:
    """Append one onboarding/account event. Never raises: an audit write must not
    turn a successful Meta call into a failed onboarding."""
    try:
        init_db()
        with _connect() as conn:
            conn.execute(
                "INSERT INTO onboarding_events (id, bot_id, stage, status, detail, created_at) "
                "VALUES (?, ?, ?, ?, ?, ?)",
                (str(uuid.uuid4()), bot_id or "", stage[:60], status[:40],
                 (detail or "")[:2000], _now()),
            )
    except Exception:  # pragma: no cover - diagnostics only
        pass


def list_events(bot_id: str, limit: int = 40) -> List[Dict[str, Any]]:
    init_db()
    with _connect() as conn:
        rows = conn.execute(
            "SELECT * FROM onboarding_events WHERE bot_id = ? ORDER BY created_at DESC LIMIT ?",
            (bot_id, int(limit)),
        ).fetchall()
    return [dict(row) for row in rows]


# --------------------------------------------------------- data deletion requests


def create_deletion_request(fb_user_id: str, note: str = "") -> str:
    """Record a Meta data-deletion request and return its public confirmation code.

    The app holds no data keyed by the Facebook app-scoped user id (bots are keyed by
    WhatsApp phone-number id), so the request is acknowledged and logged rather than
    cascading a delete across tenants.
    """
    init_db()
    code = uuid.uuid4().hex[:16]
    with _connect() as conn:
        conn.execute(
            "INSERT INTO data_deletion_requests (code, fb_user_id, status, note, created_at) "
            "VALUES (?, ?, 'completed', ?, ?)",
            (code, fb_user_id or "", (note or "")[:500], _now()),
        )
    return code


def get_deletion_request(code: str) -> Optional[Dict[str, Any]]:
    if not code:
        return None
    init_db()
    with _connect() as conn:
        return _row(
            conn.execute(
                "SELECT * FROM data_deletion_requests WHERE code = ?", (code,)
            ).fetchone()
        )
