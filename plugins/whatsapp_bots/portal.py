"""Portal billing client: paid-plan entitlement and usage reporting.

The container is the source of truth for *how many* messages were delivered; the portal is
the source of truth for *what they cost* and for whether the agency may use the product at
all. This module keeps that split honest:

* :func:`entitlement` — cached for five minutes. A definitive "not paid" (or a rejected
  instance token) stops the bot; a transport failure keeps the last known answer rather
  than silencing a paying customer's support line.
* :func:`report_usage` — sends ABSOLUTE per-period counts, so a failed report is corrected
  by the next one and a duplicate report cannot double-charge (the portal bills deltas and
  keys each ledger line on the absolute count).

Env (set per container at provisioning):
    WHATSAPP_PORTAL_URL        default https://portal.abbble.co.za
    WHATSAPP_INSTANCE_TOKEN    raw token whose sha256 is on agency_agents.instance_token_hash
"""

from __future__ import annotations

import logging
import os
import threading
import time
from typing import Any, Dict, Optional

log = logging.getLogger(__name__)

_DEFAULT_PORTAL = "https://portal.abbble.co.za"
_CACHE_TTL_SECONDS = 300.0
_TIMEOUT = 8.0

_lock = threading.Lock()
_cache: Dict[str, Any] = {"value": None, "at": 0.0}


def portal_url() -> str:
    raw = (os.environ.get("WHATSAPP_PORTAL_URL") or "").strip().rstrip("/")
    return raw or _DEFAULT_PORTAL


def instance_token() -> str:
    return (os.environ.get("WHATSAPP_INSTANCE_TOKEN") or "").strip()


def configured() -> bool:
    return bool(instance_token())


def invalidate() -> None:
    with _lock:
        _cache["value"] = None
        _cache["at"] = 0.0


def cached_entitlement() -> Optional[Dict[str, Any]]:
    with _lock:
        return _cache["value"]


async def entitlement(force: bool = False) -> Optional[Dict[str, Any]]:
    """Portal entitlement, or ``None`` when this install has no portal binding.

    ``None`` means "self-hosted / not configured" and callers treat it as unrestricted —
    the paid-only rule belongs to the ABBBLE cloud, not to a customer's own deployment.
    """
    if not configured():
        return None

    now = time.time()
    with _lock:
        cached = _cache["value"]
        cached_at = _cache["at"]
    if not force and cached is not None and (now - cached_at) < _CACHE_TTL_SECONDS:
        return cached

    try:
        import httpx
    except ImportError:  # pragma: no cover - httpx is a core dependency
        return cached

    try:
        async with httpx.AsyncClient(
            timeout=httpx.Timeout(_TIMEOUT, connect=4.0)
        ) as client:
            response = await client.get(
                f"{portal_url()}/api/whatsapp/entitlement",
                headers={
                    "Authorization": f"Bearer {instance_token()}",
                    "Accept": "application/json",
                },
            )
    except Exception as exc:
        log.warning("whatsapp-bots: entitlement check failed (%s); using last known state", exc)
        return cached

    if response.status_code == 401:
        # A rejected instance token is a deployment fault, not a transient one. Serving
        # messages on an unverifiable credential is exactly what the paid-only rule closes.
        value: Dict[str, Any] = {
            "paid": False,
            "whatsapp_enabled": False,
            "plan": "unknown",
            "billing_state": "unverified",
            "reason": "invalid_instance_token",
        }
    elif response.status_code != 200:
        log.warning(
            "whatsapp-bots: entitlement returned HTTP %s; using last known state",
            response.status_code,
        )
        return cached
    else:
        try:
            payload = response.json()
        except ValueError:
            return cached
        if not isinstance(payload, dict):
            return cached
        value = payload

    with _lock:
        _cache["value"] = value
        _cache["at"] = now
    return value


async def is_paid() -> Optional[bool]:
    """``True``/``False`` when the portal answered, ``None`` when unconfigured/unknown."""
    data = await entitlement()
    if data is None:
        return None
    return bool(data.get("paid"))


async def _json_request(
    method: str, path: str, payload: Optional[Dict[str, Any]] = None,
    *, timeout: float = 20.0,
) -> Optional[Dict[str, Any]]:
    if not configured():
        return None
    try:
        import httpx
    except ImportError:  # pragma: no cover
        return None
    try:
        async with httpx.AsyncClient(timeout=httpx.Timeout(timeout, connect=5.0)) as client:
            response = await client.request(
                method,
                f"{portal_url()}{path}",
                json=payload,
                headers={
                    "Authorization": f"Bearer {instance_token()}",
                    "Accept": "application/json",
                },
            )
    except Exception as exc:
        log.warning("whatsapp-bots: portal %s %s failed: %s", method, path, exc)
        return None

    if response.status_code != 200:
        log.warning(
            "whatsapp-bots: portal %s %s returned HTTP %s: %s",
            method, path, response.status_code, (response.text or "")[:300],
        )
        return None
    try:
        data = response.json()
    except ValueError:
        return None
    return data if isinstance(data, dict) else None


async def exchange_code(code: str) -> Optional[Dict[str, Any]]:
    """Exchange an Embedded Signup code through the portal.

    The portal holds the app secret; the response carries the business token plus the
    diagnostics (validity, scopes, WABA ids) the container used to get from ``debug_token``.
    """
    return await _json_request("POST", "/api/whatsapp/exchange", {"code": code})


async def share_credit_line(waba_id: str) -> Optional[Dict[str, Any]]:
    """Ask the portal to attach its credit line to this WABA (system token stays there)."""
    return await _json_request("POST", "/api/whatsapp/credit-line", {"waba_id": waba_id})


async def register_number(bot: Dict[str, Any]) -> bool:
    """Teach the portal which container serves this phone number (webhook routing)."""
    result = await _json_request(
        "POST", "/api/whatsapp/numbers",
        {
            "phone_number_id": bot.get("phone_number_id") or "",
            "bot_id": bot.get("id") or "",
            "waba_id": bot.get("waba_id") or "",
        },
    )
    return bool(result and result.get("ok"))


async def unregister_number(phone_number_id: str) -> bool:
    if not configured() or not phone_number_id:
        return False
    result = await _json_request(
        "DELETE",
        f"/api/whatsapp/numbers?phone_number_id={phone_number_id}",
    )
    return bool(result and result.get("ok"))


async def fetch_events(limit: int = 20) -> list:
    """Claim a batch of relay events for this tenant (empty when none are pending)."""
    data = await _json_request("GET", f"/api/whatsapp/relay/events?limit={limit}")
    if not data:
        return []
    events = data.get("events")
    return events if isinstance(events, list) else []


async def ack_events(ids: list) -> bool:
    """Mark claimed events delivered. Idempotent; ids from another tenant are ignored."""
    cleaned = [int(value) for value in ids if value is not None]
    if not configured() or not cleaned:
        return False
    result = await _json_request("POST", "/api/whatsapp/relay/events", {"ids": cleaned})
    return bool(result and result.get("ok"))


async def report_usage(bot: Dict[str, Any], usage: Dict[str, Any]) -> Optional[Dict[str, Any]]:
    """Mirror this bot's absolute period counts to the portal. Best effort."""
    if not configured():
        return None
    buckets = usage.get("buckets") or []
    if not buckets:
        return None

    try:
        import httpx
    except ImportError:  # pragma: no cover
        return None

    payload = {
        "bot_id": bot.get("id") or "",
        "phone_number_id": bot.get("phone_number_id") or "",
        "period": usage.get("period") or "",
        "buckets": [
            {
                "category": bucket.get("category") or "",
                "pricing_type": bucket.get("pricing_type") or "",
                "subtype": bucket.get("subtype") or "",
                "messages": int(bucket.get("messages") or 0),
            }
            for bucket in buckets
        ],
    }
    try:
        async with httpx.AsyncClient(
            timeout=httpx.Timeout(_TIMEOUT, connect=4.0)
        ) as client:
            response = await client.post(
                f"{portal_url()}/api/whatsapp/usage",
                json=payload,
                headers={
                    "Authorization": f"Bearer {instance_token()}",
                    "Accept": "application/json",
                },
            )
    except Exception as exc:
        log.warning("whatsapp-bots: usage report failed for bot %s: %s", bot.get("id"), exc)
        return None

    if response.status_code != 200:
        log.warning(
            "whatsapp-bots: usage report for bot %s returned HTTP %s",
            bot.get("id"), response.status_code,
        )
        return None
    try:
        return response.json()
    except ValueError:
        return None
