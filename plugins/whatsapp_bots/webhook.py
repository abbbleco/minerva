"""Meta webhook dispatch for agency WhatsApp bots.

One public endpoint serves every bot in the container. Meta posts a batch whose
``metadata.phone_number_id`` identifies the business, which is how we resolve the
tenant without a per-bot URL:

    POST /api/plugins/whatsapp_bots/webhook

Security model:
* ``X-Hub-Signature-256`` is verified with that bot's own app secret before any work.
* A bot with no app secret is rejected unless ``WHATSAPP_BOTS_ALLOW_UNSIGNED=1``
  (local testing only) — an unauthenticated endpoint that can spend an agency's model
  credits is not an acceptable default.
* Meta retries, so every inbound ``wamid`` is deduped in SQLite before a reply is sent.

Meta requires a 200 within a few seconds, so the handler acknowledges immediately and
does the model call in a detached task.
"""

from __future__ import annotations

import asyncio
import json
import logging
import os
import time
from typing import Any, Dict, List, Optional, Tuple

from plugins.whatsapp_bots import engine, kb, meta, portal, secrets, store

log = logging.getLogger(__name__)

_MAX_CONCURRENT_REPLIES = 8
_inflight: set = set()
_semaphore: Optional[asyncio.Semaphore] = None

# Account-level changes that must reach the dashboard. Without these a restricted or
# deauthorised account keeps reporting "active" until a send fails.
_ACCOUNT_FIELDS = frozenset({
    "account_update",
    "phone_number_name_update",
    "message_template_status_update",
})

# account_update event -> (bot.status, bot.onboarding_status)
_ACCOUNT_STATUS = {
    "ACCOUNT_DELETED": ("disabled", "disabled"),
    "ACCOUNT_RESTRICTION": ("restricted", "restricted"),
    "ACCOUNT_VIOLATION": ("restricted", "restricted"),
    "DISABLED_UPDATE": ("restricted", "restricted"),
    "PARTNER_APP_UNINSTALLED": ("paused", "needs_attention"),
    "PARTNER_REMOVED": ("paused", "needs_attention"),
    "ACCOUNT_OFFBOARDED": ("paused", "needs_attention"),
    "ACCOUNT_RECONNECTED": ("active", "active"),
    "PARTNER_APP_INSTALLED": ("active", "active"),
}


def _gate() -> asyncio.Semaphore:
    global _semaphore
    if _semaphore is None:
        _semaphore = asyncio.Semaphore(_MAX_CONCURRENT_REPLIES)
    return _semaphore


def _truthy(name: str) -> bool:
    return (os.environ.get(name) or "").strip().lower() in ("1", "true", "yes", "on")


def _bot_secret(bot: Dict[str, Any]) -> str:
    try:
        return secrets.decrypt(bot.get("app_secret_enc") or "")
    except secrets.SecretsUnavailable as exc:
        log.warning("whatsapp-bots: cannot decrypt app secret for bot %s: %s", bot.get("id"), exc)
        return ""


def _bot_token(bot: Dict[str, Any]) -> str:
    try:
        return secrets.decrypt(bot.get("token_enc") or "")
    except secrets.SecretsUnavailable as exc:
        log.warning("whatsapp-bots: cannot decrypt token for bot %s: %s", bot.get("id"), exc)
        return ""


def _sent_message_id(response: Dict[str, Any]) -> str:
    """The ``wamid`` Meta assigned to our reply, so later status webhooks can find it."""
    try:
        messages = response.get("messages") or []
        if messages and isinstance(messages[0], dict):
            return str(messages[0].get("id") or "")
    except Exception:  # pragma: no cover - defensive only
        pass
    return ""


# ------------------------------------------------------------------- verification


def verify_subscription(params: Dict[str, str]) -> Tuple[bool, str]:
    """Handle Meta's ``hub.challenge`` handshake. Returns ``(ok, body)``."""
    if (params.get("hub.mode") or "") != "subscribe":
        return False, "unsupported mode"
    token = params.get("hub.verify_token") or ""
    challenge = params.get("hub.challenge") or ""
    expected = (os.environ.get("WHATSAPP_BOTS_VERIFY_TOKEN") or "").strip()
    if expected and token == expected:
        return True, challenge
    for bot in store.list_bots():
        if token and token == (bot.get("verify_token") or ""):
            return True, challenge
    return False, "verification failed"


# ------------------------------------------------------------------------ dispatch


def _iter_changes(payload: Dict[str, Any]):
    """Yield ``(field, entry_id, value)`` for every change in the batch.

    ``entry[].id`` is the Messaging account id — the only tenant key ``account_update``
    carries — so it is passed through with the field.
    """
    for entry in payload.get("entry") or []:
        if not isinstance(entry, dict):
            continue
        entry_id = str(entry.get("id") or "")
        for change in entry.get("changes") or []:
            if not isinstance(change, dict):
                continue
            field = str(change.get("field") or "")
            value = change.get("value")
            if field and isinstance(value, dict):
                yield field, entry_id, value


def _message_text(message: Dict[str, Any]) -> str:
    kind = (message.get("type") or "").lower()
    if kind == "text":
        return str((message.get("text") or {}).get("body") or "")
    if kind == "button":
        return str((message.get("button") or {}).get("text") or "")
    if kind == "interactive":
        interactive = message.get("interactive") or {}
        for key in ("button_reply", "list_reply"):
            reply = interactive.get(key) or {}
            title = reply.get("title")
            if title:
                return str(title)
        return ""
    return ""


def authorize(bot: Dict[str, Any], raw_body: bytes, signature: str) -> bool:
    secret = _bot_secret(bot)
    if secret:
        return meta.verify_signature(secret, raw_body, signature)
    if _truthy("WHATSAPP_BOTS_ALLOW_UNSIGNED"):
        log.warning(
            "whatsapp-bots: accepting unsigned webhook for bot %s — testing mode only",
            bot.get("id"),
        )
        return True
    return False


async def dispatch(
    raw_body: bytes, signature: str, payload: Dict[str, Any], *, trusted: bool = False,
) -> Dict[str, Any]:
    """Validate then acknowledge. Replies run in detached tasks.

    ``trusted`` is set when the request came from the portal's forwarder, which already
    verified ``X-Hub-Signature-256`` with the partner app secret and authenticated itself
    with this container's instance token. A container without the app secret relies on it.
    """
    if (payload.get("object") or "") != "whatsapp_business_account":
        return {"accepted": 0, "ignored": "not_a_waba_event"}

    changes = list(_iter_changes(payload))
    if not changes:
        return {"accepted": 0, "ignored": "no_changes"}

    message_jobs: List[Tuple[Dict[str, Any], Dict[str, Any]]] = []
    account_jobs: List[Tuple[Dict[str, Any], str, Dict[str, Any]]] = []
    for field, entry_id, value in changes:
        if field == "messages":
            metadata = value.get("metadata") or {}
            phone_number_id = str(metadata.get("phone_number_id") or "")
            bot = store.get_bot_by_phone(phone_number_id)
            if bot is None:
                log.info(
                    "whatsapp-bots: no bot for phone_number_id=%s",
                    phone_number_id or "(missing)",
                )
                continue
            message_jobs.append((bot, value))
        elif field in _ACCOUNT_FIELDS:
            bot = store.get_bot_by_waba(entry_id)
            if bot is None:
                log.info("whatsapp-bots: no bot for waba_id=%s (%s)", entry_id, field)
                continue
            account_jobs.append((bot, field, value))
        else:
            log.debug("whatsapp-bots: ignoring webhook field %s", field)

    tenants: Dict[str, Dict[str, Any]] = {}
    for bot, _value in message_jobs:
        tenants[bot["id"]] = bot
    for bot, _field, _value in account_jobs:
        tenants[bot["id"]] = bot
    if not tenants:
        return {"accepted": 0, "ignored": "unknown_tenant"}

    # Authorise the whole batch before any side effect.
    if not trusted:
        for bot in tenants.values():
            if not authorize(bot, raw_body, signature):
                log.warning(
                    "whatsapp-bots: rejected webhook for bot %s (signature)", bot.get("id")
                )
                return {"accepted": 0, "error": "invalid_signature"}

    accepted = 0
    for bot, value in message_jobs:
        accepted += _handle_value(bot, value)
    for bot, field, value in account_jobs:
        _handle_account_change(bot, field, value)
    return {"accepted": accepted, "account_events": len(account_jobs)}


def _handle_account_change(
    bot: Dict[str, Any], field: str, value: Dict[str, Any],
) -> None:
    """Persist an account-level event and downgrade the bot's health when it matters."""
    event = str(value.get("event") or field)
    interesting = {
        key: value.get(key)
        for key in (
            "ban_info", "restriction_info", "disconnection_info",
            "partner_client_certification_info", "violation_info", "decision",
            "display_phone_number",
        )
        if value.get(key) not in (None, "", [], {})
    }
    detail = json.dumps(interesting, separators=(",", ":"))[:1500] if interesting else ""

    fields: Dict[str, Any] = {
        "last_account_event": event[:80],
        "last_account_event_at": time.time(),
    }
    status, onboarding = _ACCOUNT_STATUS.get(event, ("", ""))
    if status:
        fields["status"] = status
    if onboarding:
        fields["onboarding_status"] = onboarding
    store.update_bot(bot["id"], **fields)
    store.add_event(bot["id"], f"account:{field}", event, detail)
    log.info("whatsapp-bots: bot %s account event %s (%s)", bot["id"], event, field)


def _handle_value(bot: Dict[str, Any], value: Dict[str, Any]) -> int:
    accepted = 0
    contacts = {
        str(contact.get("wa_id") or ""): str((contact.get("profile") or {}).get("name") or "")
        for contact in (value.get("contacts") or [])
        if isinstance(contact, dict)
    }

    for status in value.get("statuses") or []:
        if not isinstance(status, dict):
            continue
        message_id = str(status.get("id") or "")
        state = str(status.get("status") or "")
        if message_id and state:
            counted = store.apply_status(
                bot["id"], message_id, state, status.get("pricing")
            )
            if counted:
                log.debug(
                    "whatsapp-bots: metered %s/%s for bot %s",
                    counted["category"], counted["pricing_type"], bot["id"],
                )

    for message in value.get("messages") or []:
        if not isinstance(message, dict):
            continue
        wa_id = str(message.get("from") or "")
        message_id = str(message.get("id") or "")
        text = _message_text(message).strip()
        if not wa_id or not message_id:
            continue
        inserted = store.record_message(
            bot_id=bot["id"], wa_id=wa_id, direction="in", body=text,
            status="received", meta_message_id=message_id,
        )
        if not inserted:
            continue
        accepted += 1
        if not text:
            log.info(
                "whatsapp-bots: bot %s got an unsupported %s message from %s",
                bot["id"], message.get("type"), wa_id,
            )
            continue
        _schedule_reply(bot, wa_id, text, message_id, contacts.get(wa_id, ""))

    return accepted


def _schedule_reply(
    bot: Dict[str, Any], wa_id: str, text: str, message_id: str, contact_name: str,
) -> None:
    try:
        loop = asyncio.get_running_loop()
    except RuntimeError:  # pragma: no cover - only outside an event loop
        log.warning("whatsapp-bots: no event loop; dropping reply for %s", wa_id)
        return
    task = loop.create_task(_reply(bot, wa_id, text, message_id, contact_name))
    _inflight.add(task)
    task.add_done_callback(_task_settled)


def _task_settled(task: "asyncio.Task") -> None:
    """Retrieve the task's exception so a failed reply never surfaces as
    'Task exception was never retrieved' in the gateway log."""
    _inflight.discard(task)
    if task.cancelled():
        return
    error = task.exception()
    if error is not None:
        log.error("whatsapp-bots: reply task failed: %s", error, exc_info=error)


async def _reply(
    bot: Dict[str, Any], wa_id: str, text: str, message_id: str, contact_name: str,
) -> None:
    async with _gate():
        token = _bot_token(bot)
        if not token:
            log.error("whatsapp-bots: bot %s has no access token", bot.get("id"))
            return

        # Paid-only gate. ``None`` means this install has no portal binding (self-hosted),
        # which stays unrestricted; a definitive False stops the bot rather than billing
        # ABBBLE for a lapsed subscription's messages.
        paid = await portal.is_paid()
        if paid is False:
            log.warning(
                "whatsapp-bots: bot %s is not on an active paid plan; not replying",
                bot.get("id"),
            )
            store.update_bot(bot["id"], status="suspended")
            store.add_event(
                bot["id"], "entitlement", "blocked", "no active paid subscription"
            )
            return

        phone_number_id = bot.get("phone_number_id") or ""

        try:
            await meta.mark_read(phone_number_id, token, message_id)
        except Exception as exc:  # read receipts are cosmetic
            log.debug("whatsapp-bots: mark_read failed: %s", exc)

        history = store.recent_conversation(bot["id"], wa_id, limit=8)
        # recent_conversation includes the message we just stored; drop the tail so the
        # prompt does not repeat the user's turn twice.
        if history and history[-1].get("content", "").strip() == text:
            history = history[:-1]

        hits = kb.retrieve(bot["id"], text, limit=4)
        context = kb.format_context(hits)

        try:
            reply_text, handoff = await asyncio.to_thread(
                engine.generate_reply,
                bot,
                user_text=text,
                history=history,
                hits=hits,
                kb_context=context,
            )
        except engine.ReplyError as exc:
            log.error("whatsapp-bots: reply failed for bot %s: %s", bot.get("id"), exc)
            return

        for chunk in engine.split_for_whatsapp(reply_text):
            try:
                response = await meta.send_text(phone_number_id, token, wa_id, chunk)
            except meta.MetaError as exc:
                log.error(
                    "whatsapp-bots: send failed for bot %s to %s: %s (%s)",
                    bot.get("id"), wa_id, exc, exc.as_dict(),
                )
                return
            except Exception as exc:  # transport/TLS/timeout from httpx
                log.error(
                    "whatsapp-bots: send transport error for bot %s to %s: %s",
                    bot.get("id"), wa_id, exc,
                )
                return
            store.record_message(
                bot_id=bot["id"], wa_id=wa_id, direction="out", body=chunk,
                status="handoff" if handoff else "sent",
                meta_message_id=_sent_message_id(response),
            )

        # Mirror absolute counts so the portal can bill the delta. Best effort: a failed
        # report is corrected by the next reply or by the dashboard's usage read.
        try:
            await portal.report_usage(bot, store.usage_for_bot(bot["id"]))
        except Exception as exc:
            log.debug("whatsapp-bots: usage report failed: %s", exc)

        if handoff:
            log.info(
                "whatsapp-bots: bot %s handed off conversation with %s (%s)",
                bot.get("id"), wa_id, contact_name or "unknown",
            )
