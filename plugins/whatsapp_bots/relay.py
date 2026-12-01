"""Relay polling worker for tenants without a public webhook URL.

Cloud containers receive Meta events over HTTP because the portal can reach them. A local
install behind NAT cannot, so the portal verifies the signature and parks the event in
``whatsapp_events``; this worker drains that queue. One task per process, and one request
per tick for the whole tenant — not one per bot, and not a cronjob (the scheduler ticks at
60s and would spawn an agent session each time).

Delivery is at-least-once: the portal claims a batch, this worker dispatches it, then
acks. A crash between the two re-delivers the batch and ``webhook`` dedupes on ``wamid``.
"""

from __future__ import annotations

import asyncio
import logging
import os
from typing import Any, Optional

from plugins.whatsapp_bots import portal, webhook

log = logging.getLogger(__name__)

_DEFAULT_INTERVAL = 3.0
_MIN_INTERVAL = 0.5
_MAX_INTERVAL = 30.0
_BATCH = 20

_task: Optional[asyncio.Task] = None


def poll_interval() -> float:
    """Seconds between polls. ``0`` disables the worker (e.g. a purely direct tenant)."""
    raw = (os.environ.get("WHATSAPP_RELAY_POLL_SECONDS") or "").strip()
    if raw == "0":
        return 0.0
    try:
        value = float(raw) if raw else _DEFAULT_INTERVAL
    except ValueError:
        value = _DEFAULT_INTERVAL
    return max(_MIN_INTERVAL, min(value, _MAX_INTERVAL))


async def _drain_once() -> int:
    events = await portal.fetch_events(limit=_BATCH)
    if not events:
        return 0

    acked: list = []
    for event in events:
        event_id = event.get("id") if isinstance(event, dict) else None
        payload = event.get("payload") if isinstance(event, dict) else None
        if not isinstance(payload, dict):
            # Malformed row: ack it so it cannot loop forever.
            if event_id is not None:
                acked.append(event_id)
            continue
        try:
            await webhook.dispatch(b"", "", payload, trusted=True)
        except Exception:
            log.warning("relay: dispatch failed for event %s", event_id, exc_info=True)
            continue
        if event_id is not None:
            acked.append(event_id)

    if acked:
        await portal.ack_events(acked)
    return len(acked)


async def _loop() -> None:
    interval = poll_interval()
    backoff = interval
    while True:
        try:
            handled = await _drain_once()
            backoff = interval
            # Drain fast while there is a backlog, idle at the configured cadence.
            await asyncio.sleep(0.05 if handled else interval)
        except asyncio.CancelledError:
            raise
        except Exception:
            log.warning("relay: poll failed; backing off %.1fs", backoff, exc_info=True)
            await asyncio.sleep(backoff)
            backoff = min(backoff * 2, _MAX_INTERVAL)


async def startup(app: Any) -> None:
    """Plugin lifecycle hook (run by the web server's lifespan).

    Polling exists only for tenants the portal cannot reach directly. A cloud container
    has a public URL, so the portal forwards to it and no worker is started here.
    """
    global _task
    if not portal.configured():
        return
    interval = poll_interval()
    if interval <= 0:
        log.info("whatsapp relay poller disabled (WHATSAPP_RELAY_POLL_SECONDS=0)")
        return

    entitlement = await portal.entitlement()
    transport = str((entitlement or {}).get("transport") or "").strip().lower()
    if transport == "direct":
        log.info("whatsapp relay poller not needed (portal forwards directly)")
        return
    if transport != "relay" and not (
        os.environ.get("WHATSAPP_RELAY_POLL_SECONDS") or ""
    ).strip():
        # Transport unknown (portal unreachable at boot): only poll when the interval was
        # set explicitly, so an unattended cloud container never polls blindly.
        log.info("whatsapp relay poller not started (transport unknown)")
        return

    if _task is not None and not _task.done():
        return
    _task = asyncio.create_task(_loop(), name="whatsapp-relay-poller")
    log.info("whatsapp relay poller started (every %.1fs)", interval)


async def shutdown(app: Any) -> None:
    """Plugin lifecycle hook: cancel the worker and let it unwind."""
    global _task
    task, _task = _task, None
    if task is None:
        return
    task.cancel()
    try:
        await task
    except asyncio.CancelledError:
        pass
