"""WhatsApp bots dashboard API — mounted at ``/api/plugins/whatsapp_bots/``.

Agency-facing: onboard a number through Meta Embedded Signup v4, manage its knowledge
base, inspect the conversation log, and finish/recover onboarding without re-running the
popup. Secrets never leave the process — a bot read returns ``token_set`` and a masked
preview, never the token.

Partner model (``WHATSAPP_PARTNER_MODE``):
  * ``tech_provider`` (default) — the customer adds their own payment method. We never
    touch their billing, and we cannot restrict their WhatsApp Manager access.
  * ``solution_partner`` — we share our credit line with the customer's Messaging account
    via ``whatsapp_credit_sharing_and_attach`` (needs ``WHATSAPP_CREDIT_LINE_ID`` and
    ``WHATSAPP_SYSTEM_TOKEN``).

Env for the partner app (set on the container, not per bot):
    META_APP_ID, META_APP_SECRET   partner app credentials (code exchange + signatures)
    META_CONFIG_ID                 Embedded Signup v4 configuration id
    META_GRAPH_VERSION             optional, default v27.0
    WHATSAPP_BOTS_VERIFY_TOKEN     optional instance-wide webhook verify token
    WHATSAPP_BOTS_ALLOW_UNSIGNED   testing only: accept webhooks with no app secret
    WHATSAPP_BOTS_DASHBOARD_URL    absolute origin for hand-offs / status links
"""

from __future__ import annotations

import asyncio
import base64
import hashlib
import hmac
import json
import logging
import os
import sqlite3
import time
from typing import Any, Dict, List, Optional, Tuple

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import HTMLResponse, PlainTextResponse
from pydantic import BaseModel, Field

from plugins.whatsapp_bots import engine, kb, meta, portal, relay, secrets, store, webhook
# Plugin lifecycle hooks, consumed by the dashboard loader (see web_server._lifespan).
from plugins.whatsapp_bots.relay import shutdown, startup  # noqa: F401

log = logging.getLogger(__name__)

router = APIRouter()

WEBHOOK_PATH = "/api/plugins/whatsapp_bots/webhook"

PAYMENT_HELP_URL = "https://www.facebook.com/business/help/488291839463771"
WHATSAPP_MANAGER_URL = "https://business.facebook.com/wa/manage/home/"


# ------------------------------------------------------------------------ payloads


class BotCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    business_name: str = ""
    business_id: str = ""
    phone_number_id: str = ""
    waba_id: str = ""
    display_phone: str = ""
    access_token: str = ""
    app_secret: str = ""
    verify_token: str = ""
    kb_mode: str = "none"
    kb_url: str = ""
    system_prompt: str = ""
    greeting: str = ""
    handoff_keywords: str = ""
    agency_id: str = ""


class BotPatch(BaseModel):
    name: Optional[str] = None
    business_name: Optional[str] = None
    business_id: Optional[str] = None
    phone_number_id: Optional[str] = None
    waba_id: Optional[str] = None
    display_phone: Optional[str] = None
    access_token: Optional[str] = None
    app_secret: Optional[str] = None
    verify_token: Optional[str] = None
    status: Optional[str] = None
    kb_mode: Optional[str] = None
    kb_url: Optional[str] = None
    system_prompt: Optional[str] = None
    greeting: Optional[str] = None
    handoff_keywords: Optional[str] = None


class TextDocument(BaseModel):
    title: str = ""
    content: str = Field(min_length=1)


class UrlDocument(BaseModel):
    url: str = Field(min_length=4)


class SearchQuery(BaseModel):
    query: str = Field(min_length=1)
    limit: int = 4


class PreviewRequest(BaseModel):
    text: str = Field(min_length=1)


class OnboardingSession(BaseModel):
    agency_id: str = ""


class OnboardingComplete(BaseModel):
    state: str = Field(min_length=8)
    code: str = ""
    # Embedded Signup v4 session-info payload.
    event: str = ""
    waba_id: str = ""
    waba_ids: List[str] = Field(default_factory=list)
    phone_number_id: str = ""
    business_id: str = ""
    coexistence: bool = False
    # Bot + registration settings.
    name: str = "WhatsApp bot"
    business_name: str = ""
    pin: str = ""
    verify_token: str = ""
    data_localization_region: str = ""
    kb_mode: str = "none"
    kb_url: str = ""


class FinishOnboarding(BaseModel):
    pin: str = ""
    data_localization_region: str = ""


# ------------------------------------------------------------------------- helpers


def _partner_mode() -> str:
    """Billing model for THIS deployment.

    A portal-bound install (our cloud) always bills through ABBBLE's Solution Partner
    credit line, so the mode is fixed. A self-hosted install is its own Tech Provider:
    the agency owns the Meta app and the customer pays Meta directly, so the mode follows
    ``WHATSAPP_PARTNER_MODE`` (default ``tech_provider``).
    """
    configured = (os.environ.get("WHATSAPP_PARTNER_MODE") or "").strip().lower()
    if portal.configured():
        if configured and configured not in ("solution_partner", "sp", "partner"):
            log.warning(
                "WHATSAPP_PARTNER_MODE=%s ignored: a portal-bound install bills through "
                "the Solution Partner credit line", configured,
            )
        return "solution_partner"
    configured = configured or "tech_provider"
    return "solution_partner" if configured in ("solution_partner", "sp", "partner") else "tech_provider"


def _env_float(name: str, default: float = 0.0) -> float:
    try:
        raw = (os.environ.get(name) or "").strip()
        return float(raw) if raw else default
    except ValueError:
        return default


def _credit_line_present() -> bool:
    if portal.configured():
        return bool((portal.cached_entitlement() or {}).get("credit_line_configured"))
    return bool(
        (os.environ.get("WHATSAPP_CREDIT_LINE_ID") or "").strip()
        and (os.environ.get("WHATSAPP_SYSTEM_TOKEN") or "").strip()
    )


def _billing_ready() -> bool:
    """Whether billing can proceed for this deployment's partner mode.

    Tech Provider needs no credit line: the customer's own payment method is the billing
    relationship. Solution Partner cannot proceed without a shared credit line, because
    Meta stops delivering service messages past the free tier once the number has no
    payment method.
    """
    if _partner_mode() != "solution_partner":
        return True
    return _credit_line_present()


def _billing_info() -> Dict[str, Any]:
    mode = _partner_mode()
    return {
        "mode": mode,
        # ``managed`` = bound to the ABBBLE portal (cloud). A local install is unmanaged.
        "managed": portal.configured(),
        "billing_ready": _billing_ready(),
        "credit_line_configured": _credit_line_present(),
        "currency": (os.environ.get("WHATSAPP_CREDIT_CURRENCY") or "USD").strip().upper(),
        "service_rate_usd": _env_float("WHATSAPP_SERVICE_RATE_USD"),
        "markup_percent": _env_float("WHATSAPP_MARKUP_PERCENT"),
        "free_tier_messages_per_number": 1000,
    }


async def _require_paid() -> Optional[Dict[str, Any]]:
    """Gate an operation on an active paid subscription.

    Returns the entitlement (``None`` for a self-hosted install with no portal binding)
    and raises 402 with an upgrade link when the agency is definitively unpaid.
    """
    data = await portal.entitlement()
    if data is None:
        return None
    if not data.get("paid"):
        raise HTTPException(
            status_code=402,
            detail={
                "message": "WhatsApp bots require an active paid Minerva subscription.",
                "plan": data.get("plan") or "free",
                "billing_state": data.get("billing_state") or "free",
                "upgrade_url": data.get("upgrade_url") or f"{portal.portal_url()}/plans",
                "reason": data.get("reason") or "plan_required",
            },
        )
    return data


def _usage_payload(
    *, bot_id: str = "", period: Optional[str] = None, agency_id: str = "",
) -> Dict[str, Any]:
    """Usage + a transparent cost estimate. The estimate is only meaningful once an
    operator sets a per-message rate; Meta's real rate varies by market."""
    data = (
        store.usage_for_bot(bot_id, period)
        if bot_id
        else store.usage_summary(period, agency_id or None)
    )
    buckets = data.get("buckets") or []
    delivered = sum(int(bucket.get("messages") or 0) for bucket in buckets)
    billable = sum(
        int(bucket.get("messages") or 0)
        for bucket in buckets if bucket.get("pricing_type") == "regular"
    )
    free_tier = sum(
        int(bucket.get("messages") or 0)
        for bucket in buckets if bucket.get("subtype") == "free_tier"
    )
    unknown = sum(
        int(bucket.get("messages") or 0)
        for bucket in buckets if bucket.get("pricing_type") == "unknown"
    )
    rate = _env_float("WHATSAPP_SERVICE_RATE_USD")
    cost = billable * rate
    charge = cost * (1.0 + _env_float("WHATSAPP_MARKUP_PERCENT") / 100.0)
    return {
        "period": data.get("period"),
        "delivered": delivered,
        "billable": billable,
        "free_tier": free_tier,
        "unknown": unknown,
        "buckets": buckets,
        "rate_configured": rate > 0,
        "estimated_meta_cost": round(cost, 4),
        "suggested_charge": round(charge, 4),
        "currency": (os.environ.get("WHATSAPP_CREDIT_CURRENCY") or "USD").strip().upper(),
    }


def _app_id() -> str:
    return (os.environ.get("META_APP_ID") or "").strip()


def _public_bot(bot: Dict[str, Any]) -> Dict[str, Any]:
    stats = store.document_stats(bot["id"])
    expires_at = float(bot.get("token_expires_at") or 0)
    days_left = int((expires_at - time.time()) // 86400) if expires_at else 0
    return {
        "id": bot["id"],
        "name": bot.get("name") or "",
        "agency_id": bot.get("agency_id") or "",
        "phone_number_id": bot.get("phone_number_id") or "",
        "waba_id": bot.get("waba_id") or "",
        "display_phone": bot.get("display_phone") or "",
        "business_name": bot.get("business_name") or "",
        "business_id": bot.get("business_id") or "",
        "status": bot.get("status") or "pending",
        "onboarding_status": bot.get("onboarding_status") or "pending",
        "partner_mode": bot.get("partner_mode") or _partner_mode(),
        "coexistence": bool(bot.get("coexistence")),
        "registered_at": bot.get("registered_at") or 0,
        "token_expires_at": expires_at,
        "token_days_left": days_left,
        "data_localization_region": bot.get("data_localization_region") or "",
        "last_account_event": bot.get("last_account_event") or "",
        "last_account_event_at": bot.get("last_account_event_at") or 0,
        "kb_mode": bot.get("kb_mode") or "none",
        "kb_url": bot.get("kb_url") or "",
        "system_prompt": bot.get("system_prompt") or "",
        "greeting": bot.get("greeting") or "",
        "handoff_keywords": bot.get("handoff_keywords") or "",
        "token_set": bool(bot.get("token_enc")),
        "token_preview": secrets.preview(bot.get("token_enc") or ""),
        "app_secret_set": bool(bot.get("app_secret_enc")),
        "verify_token_set": bool(bot.get("verify_token")),
        "pin_set": bool(bot.get("registration_pin_enc")),
        "kb_documents": stats["documents"],
        "kb_chunks": stats["chunks"],
        "created_at": bot.get("created_at") or 0,
        "updated_at": bot.get("updated_at") or 0,
    }


def _require_bot(bot_id: str) -> Dict[str, Any]:
    bot = store.get_bot(bot_id)
    if bot is None:
        raise HTTPException(status_code=404, detail="bot not found")
    return bot


def _webhook_url(request: Request) -> str:
    return f"{str(request.base_url).rstrip('/')}{WEBHOOK_PATH}"


def _dashboard_url(request: Request) -> str:
    return (os.environ.get("WHATSAPP_BOTS_DASHBOARD_URL") or str(request.base_url)).rstrip("/")


def _bot_token(bot: Dict[str, Any]) -> str:
    try:
        return secrets.decrypt(bot.get("token_enc") or "")
    except secrets.SecretsUnavailable as exc:
        raise HTTPException(
            status_code=500,
            detail=f"Stored credential cannot be decrypted: {exc}",
        ) from exc


def _registration_hint(exc: meta.MetaError) -> str:
    """Translate the failures operators actually hit into what to do next."""
    if exc.code == 133016:
        return (
            "Meta blocked registration for this number for 72 hours after 10 attempts "
            "(error 133016). Wait for the window to pass, then retry."
        )
    if exc.code in (100, 190):
        return (
            "Meta rejected the request as unauthenticated or malformed. Re-run Embedded "
            "Signup so a fresh business token is issued."
        )
    if exc.code == 10:
        return (
            "The app lacks permission for this number. Confirm App Review advanced access "
            "for whatsapp_business_messaging and whatsapp_business_management."
        )
    detail = f"{exc}"
    if exc.code:
        detail += f" (error {exc.code})"
    return detail


async def _resolve_waba(
    token: str, phone_number_id: str, explicit: str, candidates: List[str],
) -> str:
    """Pick the Messaging account that actually owns this phone number.

    v4 sends ``waba_ids`` for multi-WABA flows; subscribing the wrong one would leave the
    number silent, so we prove ownership before choosing.
    """
    if explicit.strip():
        return explicit.strip()
    unique = [candidate for candidate in candidates if (candidate or "").strip()]
    if len(unique) == 1:
        return unique[0].strip()
    for candidate in unique:
        try:
            phones = await meta.list_phone_numbers(candidate, token)
        except meta.MetaError:
            continue
        if any(str(phone.get("id") or "") == phone_number_id for phone in phones):
            return candidate
    if unique:
        return unique[0].strip()
    return await _discover_waba(token)


async def _discover_waba(token: str) -> str:
    """Best-effort WABA discovery from the token's granular scopes."""
    try:
        info = await meta.debug_token(token)
    except meta.MetaError:
        return ""
    data = info.get("data") if isinstance(info, dict) else None
    if not isinstance(data, dict):
        return ""
    for scope in data.get("granular_scopes") or []:
        if not isinstance(scope, dict):
            continue
        if scope.get("scope") in meta.REQUIRED_SCOPES:
            targets = scope.get("target_ids") or []
            if targets:
                return str(targets[0])
    return ""


def _step(steps: List[Dict[str, Any]], bot_id: str, key: str, ok: bool, detail: str = "") -> None:
    steps.append({"key": key, "ok": ok, "detail": detail})
    store.add_event(bot_id, key, "ok" if ok else "failed", detail)


async def _run_post_steps(
    bot: Dict[str, Any], token: str, *, pin: str, region: str,
    skip_register: bool = False,
) -> Tuple[List[Dict[str, Any]], str]:
    """Subscribe → share credit line (SP only) → register. Returns (steps, status).

    Each step is recorded separately and a failure does not abort the rest: a bot whose
    registration failed still needs its webhook subscription so a retry can succeed.
    """
    steps: List[Dict[str, Any]] = []
    bot_id = bot["id"]
    waba_id = bot.get("waba_id") or ""
    phone_number_id = bot.get("phone_number_id") or ""
    coexistence = bool(bot.get("coexistence"))

    try:
        await meta.subscribe_app(waba_id, token)
        _step(steps, bot_id, "subscribe_webhooks", True, waba_id)
    except meta.MetaError as exc:
        _step(steps, bot_id, "subscribe_webhooks", False, _registration_hint(exc))

    if _partner_mode() == "solution_partner":
        if portal.configured():
            shared = await portal.share_credit_line(waba_id)
            if shared is None:
                _step(
                    steps, bot_id, "share_credit_line", False,
                    "The portal could not share the credit line. Check "
                    "WHATSAPP_CREDIT_LINE_ID and WHATSAPP_SYSTEM_TOKEN on the portal.",
                )
            else:
                _step(
                    steps, bot_id, "share_credit_line", True,
                    str(shared.get("currency") or ""),
                )
        else:
            credit_line = (os.environ.get("WHATSAPP_CREDIT_LINE_ID") or "").strip()
            system_token = (os.environ.get("WHATSAPP_SYSTEM_TOKEN") or "").strip()
            currency = (os.environ.get("WHATSAPP_CREDIT_CURRENCY") or "USD").strip().upper()
            if not credit_line or not system_token:
                _step(
                    steps, bot_id, "share_credit_line", False,
                    "Solution Partner mode needs WHATSAPP_CREDIT_LINE_ID and "
                    "WHATSAPP_SYSTEM_TOKEN on this instance.",
                )
            else:
                try:
                    await meta.share_credit_line(credit_line, waba_id, currency, system_token)
                    _step(steps, bot_id, "share_credit_line", True, currency)
                except meta.MetaError as exc:
                    _step(steps, bot_id, "share_credit_line", False, _registration_hint(exc))

    if skip_register:
        _step(
            steps, bot_id, "register_phone", True,
            "skipped — number already registered; token refreshed only",
        )
    elif coexistence:
        _step(
            steps, bot_id, "register_phone", True,
            "skipped — WhatsApp Business app coexistence keeps the number registered",
        )
    elif not phone_number_id:
        _step(steps, bot_id, "register_phone", False, "No phone number id was returned.")
    else:
        try:
            await meta.register_phone(
                phone_number_id, token, pin, data_localization_region=region,
            )
            store.update_bot(bot_id, registered_at=time.time())
            _step(steps, bot_id, "register_phone", True, region or "no local storage")
        except meta.MetaError as exc:
            _step(steps, bot_id, "register_phone", False, _registration_hint(exc))

    failed = [step for step in steps if not step["ok"]]
    status = "needs_attention" if failed else "active"
    store.update_bot(bot_id, onboarding_status=status)
    return steps, status


# ---------------------------------------------------------------------------- read


@router.get("/health")
def health() -> Dict[str, Any]:
    return {"ok": True, "bots": store.count_bots()}


@router.get("/config")
async def config(request: Request) -> Dict[str, Any]:
    signup = meta.embedded_signup_config()
    mode = _partner_mode()
    entitlement = await portal.entitlement()
    return {
        "app_id": signup["app_id"],
        "config_id": signup["config_id"],
        "graph_version": signup["graph_version"],
        "signup_ready": bool(signup["app_id"] and signup["config_id"]),
        "has_app_secret": bool((os.environ.get("META_APP_SECRET") or "").strip())
        or portal.configured(),
        "webhook_verified_by": (
            "portal" if portal.configured()
            else ("local" if (os.environ.get("META_APP_SECRET") or "").strip() else "none")
        ),
        "partner_mode": mode,
        "billing": _billing_info(),
        "relay": {
            "enabled": (
                portal.configured()
                and relay.poll_interval() > 0
                and str((portal.cached_entitlement() or {}).get("transport") or "") != "direct"
            ),
            "poll_seconds": relay.poll_interval(),
        },
        "allow_unsigned": (os.environ.get("WHATSAPP_BOTS_ALLOW_UNSIGNED") or "")
        .strip().lower() in ("1", "true", "yes", "on"),
        "webhook_url": _webhook_url(request),
        "webhook_path": WEBHOOK_PATH,
        "dashboard_url": _dashboard_url(request),
        "data_regions": sorted(meta.SUPPORTED_DATA_REGIONS),
        "required_permissions": list(meta.REQUIRED_SCOPES),
        # App-level webhook fields an operator must subscribe in the App Dashboard.
        "recommended_webhook_fields": [
            "messages", "account_update", "phone_number_name_update",
        ],
        "whatsapp_manager_url": WHATSAPP_MANAGER_URL,
        "verify_token_env": (os.environ.get("WHATSAPP_BOTS_VERIFY_TOKEN") or "") != "",
        "entitlement": (
            {"configured": False, "paid": True, "plan": "self-hosted",
             "whatsapp_enabled": True}
            if entitlement is None
            else {"configured": True, **entitlement}
        ),
    }


@router.get("/entitlement")
async def entitlement_state(force: bool = False) -> Dict[str, Any]:
    """Plan gate for this container. ``force`` bypasses the five-minute cache."""
    data = await portal.entitlement(force=force)
    if data is None:
        return {
            "configured": False, "paid": True, "plan": "self-hosted",
            "billing_state": "self-hosted", "whatsapp_enabled": True,
            "upgrade_url": f"{portal.portal_url()}/plans",
        }
    return {"configured": True, **data}


@router.get("/bots")
def list_bots(agency_id: str = "") -> Dict[str, Any]:
    bots = store.list_bots(agency_id or None)
    return {"bots": [_public_bot(bot) for bot in bots]}


@router.get("/bots/{bot_id}")
def get_bot(bot_id: str) -> Dict[str, Any]:
    return _public_bot(_require_bot(bot_id))


@router.get("/bots/{bot_id}/messages")
def get_messages(bot_id: str, limit: int = 50) -> Dict[str, Any]:
    _require_bot(bot_id)
    return {"messages": store.list_messages(bot_id, limit=max(1, min(limit, 200)))}


@router.get("/bots/{bot_id}/usage")
async def bot_usage(bot_id: str, period: str = "") -> Dict[str, Any]:
    """Delivered-message usage for one bot, classified the way Meta bills it.

    Reporting is absolute, so syncing on read is safe and keeps the portal current even
    when no further message is sent.
    """
    bot = _require_bot(bot_id)
    usage = store.usage_for_bot(bot_id, period.strip() or None)
    await portal.report_usage(bot, usage)
    return _usage_payload(bot_id=bot_id, period=usage.get("period"))


@router.get("/usage/summary")
def usage_summary(period: str = "", agency_id: str = "") -> Dict[str, Any]:
    """Usage across every bot (or one agency), for subscription invoicing."""
    return _usage_payload(period=period.strip() or None, agency_id=agency_id.strip())


@router.get("/bots/{bot_id}/onboarding")
def onboarding_state(bot_id: str) -> Dict[str, Any]:
    """Setup health: audit trail, what still needs doing, token lifetime."""
    bot = _require_bot(bot_id)
    public = _public_bot(bot)
    events = store.list_events(bot_id, limit=40)

    warnings: List[str] = []
    if not _billing_ready():
        warnings.append(
            "The Solution Partner credit line is not configured — onboarding is blocked "
            "until WHATSAPP_CREDIT_LINE_ID and WHATSAPP_SYSTEM_TOKEN are set. Without it "
            "Meta stops delivering service messages after the free tier."
        )
    if not public["token_set"]:
        warnings.append("No business token stored — run Embedded Signup again.")
    elif public["token_expires_at"] and public["token_days_left"] <= 7:
        warnings.append(
            f"The business token expires in {max(public['token_days_left'], 0)} day(s). "
            "Re-run Embedded Signup to issue a fresh one."
        )
    if not public["coexistence"] and not public["registered_at"]:
        warnings.append("The phone number is not registered for Cloud API yet.")
    if not public["app_secret_set"] and not portal.configured():
        warnings.append(
            "No app secret on this bot — inbound webhooks cannot be signature-verified."
        )

    next_steps: List[Dict[str, Any]] = []
    if _partner_mode() == "tech_provider":
        # Self-hosted Tech Provider: nobody shares a credit line, so the customer's card
        # is the only thing that keeps service messages flowing past the free tier.
        next_steps.append({
            "key": "payment_method",
            "label": "Customer adds a payment method in WhatsApp Manager",
            "url": PAYMENT_HELP_URL,
            "manager_url": WHATSAPP_MANAGER_URL,
            "applies": True,
        })
    next_steps.extend([
        {
            "key": "display_name",
            "label": "Display name approval (test numbers send only 5 messages/24h until approved)",
            "url": WHATSAPP_MANAGER_URL,
            "manager_url": WHATSAPP_MANAGER_URL,
            "applies": True,
        },
        {
            "key": "business_verification",
            "label": "Customer completes Business Verification for higher messaging limits",
            "url": WHATSAPP_MANAGER_URL,
            "manager_url": WHATSAPP_MANAGER_URL,
            "applies": True,
        },
    ])

    return {
        "bot": public,
        "events": events,
        "warnings": warnings,
        "billing": _billing_info(),
        "next_steps": next_steps,
    }


# --------------------------------------------------------------------------- write


@router.post("/bots")
async def create_bot(payload: BotCreate) -> Dict[str, Any]:
    await _require_paid()
    if payload.phone_number_id and store.get_bot_by_phone(payload.phone_number_id):
        raise HTTPException(
            status_code=409,
            detail="That phone number is already attached to a bot on this instance.",
        )
    try:
        bot = store.create_bot(
            name=payload.name.strip(),
            agency_id=payload.agency_id.strip(),
            phone_number_id=payload.phone_number_id.strip(),
            waba_id=payload.waba_id.strip(),
            display_phone=payload.display_phone.strip(),
            business_name=payload.business_name.strip(),
            business_id=payload.business_id.strip(),
            token_enc=secrets.encrypt(payload.access_token),
            app_secret_enc=secrets.encrypt(payload.app_secret),
            verify_token=payload.verify_token.strip(),
            status="active" if payload.access_token.strip() else "pending",
            onboarding_status="active" if payload.access_token.strip() else "pending",
            partner_mode=_partner_mode(),
            kb_mode=payload.kb_mode if payload.kb_mode in ("none", "documents", "url") else "none",
            kb_url=payload.kb_url.strip(),
            system_prompt=payload.system_prompt.strip(),
            greeting=payload.greeting.strip(),
            handoff_keywords=payload.handoff_keywords.strip(),
        )
    except sqlite3.IntegrityError as exc:
        raise HTTPException(status_code=409, detail=str(exc)) from exc
    store.add_event(bot["id"], "manual_create", "ok", payload.phone_number_id)
    await portal.register_number(bot)
    return _public_bot(bot)


@router.patch("/bots/{bot_id}")
def patch_bot(bot_id: str, payload: BotPatch) -> Dict[str, Any]:
    _require_bot(bot_id)
    fields: Dict[str, Any] = {}
    for name in (
        "name", "business_name", "business_id", "phone_number_id", "waba_id",
        "display_phone", "verify_token", "status", "kb_url", "system_prompt",
        "greeting", "handoff_keywords",
    ):
        value = getattr(payload, name)
        if value is not None:
            fields[name] = value.strip() if isinstance(value, str) else value
    if payload.kb_mode is not None:
        if payload.kb_mode not in ("none", "documents", "url"):
            raise HTTPException(status_code=422, detail="kb_mode must be none, documents or url")
        fields["kb_mode"] = payload.kb_mode
    if payload.access_token is not None:
        fields["token_enc"] = secrets.encrypt(payload.access_token)
        if payload.access_token.strip():
            fields.setdefault("status", "active")
    if payload.app_secret is not None:
        fields["app_secret_enc"] = secrets.encrypt(payload.app_secret)
    try:
        bot = store.update_bot(bot_id, **fields)
    except sqlite3.IntegrityError as exc:
        raise HTTPException(
            status_code=409, detail="That phone number is already attached to another bot."
        ) from exc
    return _public_bot(bot or _require_bot(bot_id))


@router.delete("/bots/{bot_id}")
async def delete_bot(bot_id: str) -> Dict[str, Any]:
    bot = _require_bot(bot_id)
    # Clear portal routing first: a stale phone_number_id would forward a deleted bot's
    # customer messages to a container that no longer knows the tenant.
    await portal.unregister_number(bot.get("phone_number_id") or "")
    store.delete_bot(bot_id)
    return {"deleted": True, "id": bot_id}


# -------------------------------------------------------------------- knowledge base


@router.get("/bots/{bot_id}/kb")
def list_kb(bot_id: str) -> Dict[str, Any]:
    _require_bot(bot_id)
    return {
        "documents": store.list_documents(bot_id),
        "stats": store.document_stats(bot_id),
    }


@router.post("/bots/{bot_id}/kb/text")
async def add_kb_text(bot_id: str, payload: TextDocument) -> Dict[str, Any]:
    bot = _require_bot(bot_id)
    try:
        document = await asyncio.to_thread(
            kb.ingest_text,
            bot_id=bot["id"],
            title=payload.title.strip() or "Untitled document",
            content=payload.content,
        )
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    if (bot.get("kb_mode") or "none") == "none":
        store.update_bot(bot["id"], kb_mode="documents")
    return {"document": document, "stats": store.document_stats(bot["id"])}


@router.post("/bots/{bot_id}/kb/url")
async def add_kb_url(bot_id: str, payload: UrlDocument) -> Dict[str, Any]:
    bot = _require_bot(bot_id)
    try:
        document = await kb.ingest_url(bot_id=bot["id"], url=payload.url.strip())
    except ValueError as exc:
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except Exception as exc:  # network / TLS / DNS
        raise HTTPException(status_code=502, detail=f"Could not fetch that URL: {exc}") from exc
    store.update_bot(bot["id"], kb_mode="url", kb_url=payload.url.strip())
    return {"document": document, "stats": store.document_stats(bot["id"])}


@router.delete("/bots/{bot_id}/kb/{doc_id}")
def delete_kb_document(bot_id: str, doc_id: str) -> Dict[str, Any]:
    _require_bot(bot_id)
    if not store.delete_document(bot_id, doc_id):
        raise HTTPException(status_code=404, detail="document not found")
    return {"deleted": True, "stats": store.document_stats(bot_id)}


@router.post("/bots/{bot_id}/kb/search")
def search_kb(bot_id: str, payload: SearchQuery) -> Dict[str, Any]:
    _require_bot(bot_id)
    hits = kb.retrieve(bot_id, payload.query, limit=max(1, min(payload.limit, 10)))
    return {
        "hits": [
            {"text": hit.get("text") or "", "doc_id": hit.get("doc_id") or "",
             "score": hit.get("score")}
            for hit in hits
        ]
    }


# ----------------------------------------------------------------------- onboarding


@router.post("/onboarding/session")
async def onboarding_session(request: Request, payload: OnboardingSession) -> Dict[str, Any]:
    await _require_paid()
    signup = meta.embedded_signup_config()
    state = store.create_onboarding(payload.agency_id.strip())
    store.purge_onboarding()
    return {
        "state": state,
        "app_id": signup["app_id"],
        "config_id": signup["config_id"],
        "graph_version": signup["graph_version"],
        "signup_ready": bool(signup["app_id"] and signup["config_id"]),
        "partner_mode": _partner_mode(),
        "billing": _billing_info(),
        "billing_ready": _billing_ready(),
        "data_regions": sorted(meta.SUPPORTED_DATA_REGIONS),
        "required_permissions": list(meta.REQUIRED_SCOPES),
        # App-level webhook fields an operator must subscribe in the App Dashboard.
        "recommended_webhook_fields": [
            "messages", "account_update", "phone_number_name_update",
        ],
        "webhook_url": _webhook_url(request),
        "dashboard_url": _dashboard_url(request),
    }


@router.post("/onboarding/complete")
async def onboarding_complete(payload: OnboardingComplete) -> Dict[str, Any]:
    await _require_paid()
    # Billing next: without a shared credit line the customer has no payment method and
    # Meta stops delivering service messages after the 1,000/month free tier. Failing
    # here (before the one-time state is consumed) keeps the popup retryable.
    if not _billing_ready():
        store.add_event("", "billing_check", "failed", "credit line not configured")
        raise HTTPException(
            status_code=503,
            detail={
                "message": (
                    "This instance bills WhatsApp through ABBBLE's Solution Partner "
                    "credit line, but it is not configured."
                ),
                "missing": [
                    "WHATSAPP_CREDIT_LINE_ID",
                    "WHATSAPP_SYSTEM_TOKEN",
                ],
                "note": (
                    "Without a shared credit line the customer has no payment method, "
                    "and Meta stops delivering service messages after the 1,000 "
                    "messages/number/month free tier."
                ),
            },
        )

    record = store.pop_onboarding(payload.state)
    if record is None:
        raise HTTPException(
            status_code=410,
            detail="This signup session expired or was already used. Start again.",
        )

    coexistence = bool(payload.coexistence) or payload.event == (
        "FINISH_WHATSAPP_BUSINESS_APP_ONBOARDING"
    )

    if not payload.code.strip():
        store.add_event("", "exchange_code", "failed", "no code returned by the popup")
        raise HTTPException(
            status_code=422,
            detail=(
                "Meta returned the business assets but no authorization code. That happens "
                "when the popup is closed with X on the final screen instead of Finish. "
                "Run Connect with Meta again and press Finish."
            ),
        )

    if portal.configured():
        exchange = await portal.exchange_code(payload.code)
        if exchange is None:
            store.add_event("", "exchange_code", "failed", "portal exchange failed")
            raise HTTPException(
                status_code=502,
                detail=(
                    "The portal could not exchange the signup code. Check its logs and "
                    "that META_APP_ID / META_APP_SECRET are set there."
                ),
            )
    else:
        try:
            exchange = await meta.exchange_code(payload.code)
        except meta.MetaError as exc:
            store.add_event("", "exchange_code", "failed", str(exc))
            raise HTTPException(status_code=400, detail=exc.as_dict()) from exc

    token = str(exchange.get("access_token") or "")
    if not token:
        raise HTTPException(status_code=400, detail="Meta returned no business token.")
    expires_in = int(exchange.get("expires_in") or 0)
    token_expires_at = float(exchange.get("expires_at") or 0) or (
        time.time() + expires_in if expires_in else 0
    )
    store.add_event("", "exchange_code", "ok", f"expires_in={expires_in}")

    # Portal-bound installs get diagnostics alongside the token; self-hosted verifies here.
    problems: List[str] = list(exchange.get("problems") or [])
    if not portal.configured():
        try:
            debug = await meta.debug_token(token)
            problems = meta.token_problems(debug, expected_app_id=_app_id())
            debug_expiry = meta.token_expiry(debug)
            if debug_expiry:
                token_expires_at = float(debug_expiry)
        except meta.MetaError as exc:
            problems = [f"Could not verify the business token with Meta: {exc}"]
    if problems:
        store.add_event("", "verify_token", "failed", "; ".join(problems))
        raise HTTPException(
            status_code=400,
            detail={
                "message": "The business token Meta issued cannot be used.",
                "problems": problems,
            },
        )

    phone_number_id = payload.phone_number_id.strip()
    candidates = list(payload.waba_ids or [])
    for value in exchange.get("waba_ids") or []:
        if value and value not in candidates:
            candidates.append(str(value))
    waba_id = await _resolve_waba(
        token, phone_number_id, payload.waba_id, candidates,
    )
    if not waba_id:
        raise HTTPException(
            status_code=422,
            detail="Meta did not report a WhatsApp Business Account for this signup.",
        )

    display_phone = ""
    try:
        phones = await meta.list_phone_numbers(waba_id, token)
    except meta.MetaError:
        phones = []
    if not phone_number_id:
        if len(phones) == 1:
            phone_number_id = str(phones[0].get("id") or "")
        elif len(phones) > 1:
            raise HTTPException(
                status_code=422,
                detail={
                    "message": "This account has several phone numbers; choose one.",
                    "phone_numbers": [
                        {"id": phone.get("id"), "display": phone.get("display_phone_number")}
                        for phone in phones
                    ],
                },
            )
    for phone in phones:
        if str(phone.get("id") or "") == phone_number_id:
            display_phone = str(phone.get("display_phone_number") or "")
    if not phone_number_id:
        raise HTTPException(
            status_code=422,
            detail="No phone number is attached to that WhatsApp Business Account yet.",
        )
    existing = store.get_bot_by_phone(phone_number_id)
    if existing is not None and (existing.get("waba_id") or "") != waba_id:
        raise HTTPException(
            status_code=409,
            detail=(
                "That phone number is attached to a different WhatsApp Business Account "
                "on this instance."
            ),
        )

    region = payload.data_localization_region.strip().upper()
    if region and region not in meta.SUPPORTED_DATA_REGIONS:
        raise HTTPException(
            status_code=422,
            detail=f"{region} is not a supported data-localisation region.",
        )

    if existing is not None:
        # Re-authorisation: the Embedded Signup business token expired (the standard
        # configuration issues a ~60-day token) or the customer re-consented. Refresh it
        # in place — the number is already registered, so re-registering it would only
        # risk the 10-attempts-per-72h limit.
        # Never un-restrict on a token refresh: only Meta's account_update may lift that.
        previous_status = existing.get("status") or ""
        restored_status = (
            previous_status if previous_status in ("restricted", "disabled") else "active"
        )
        store.update_bot(
            existing["id"],
            token_enc=secrets.encrypt(token),
            token_expires_at=token_expires_at,
            app_secret_enc=secrets.encrypt(os.environ.get("META_APP_SECRET") or ""),
            business_id=payload.business_id.strip() or existing.get("business_id") or "",
            status=restored_status,
            onboarding_status="pending",
        )
        store.add_event(existing["id"], "reauthorize", "ok", f"expires_in={expires_in}")
        refreshed = store.get_bot(existing["id"]) or existing
        # Only skip registration when the number really is registered. If the first
        # attempt failed at that step, a re-authorisation is the natural retry.
        already_registered = bool(existing.get("registered_at")) or bool(
            existing.get("coexistence")
        )
        pin = payload.pin.strip()
        if not pin:
            try:
                pin = secrets.decrypt(existing.get("registration_pin_enc") or "")
            except secrets.SecretsUnavailable:
                pin = ""
        steps, status = await _run_post_steps(
            refreshed, token, pin=pin,
            region=region or (refreshed.get("data_localization_region") or ""),
            skip_register=already_registered,
        )
        return {
            "bot": _public_bot(store.get_bot(existing["id"]) or refreshed),
            "steps": steps,
            "onboarding_status": status,
            "reauthorized": True,
            "billing": _billing_info(),
            "whatsapp_manager_url": WHATSAPP_MANAGER_URL,
        }

    bot = store.create_bot(
        name=payload.name.strip() or "WhatsApp bot",
        agency_id=(record.get("agency_id") or "").strip(),
        phone_number_id=phone_number_id,
        waba_id=waba_id,
        display_phone=display_phone,
        business_name=payload.business_name.strip(),
        business_id=payload.business_id.strip(),
        token_enc=secrets.encrypt(token),
        app_secret_enc=secrets.encrypt(os.environ.get("META_APP_SECRET") or ""),
        verify_token=payload.verify_token.strip()
        or (os.environ.get("WHATSAPP_BOTS_VERIFY_TOKEN") or "").strip(),
        status="active",
        onboarding_status="pending",
        partner_mode=_partner_mode(),
        coexistence=1 if coexistence else 0,
        token_expires_at=token_expires_at,
        registration_pin_enc=secrets.encrypt(payload.pin),
        data_localization_region=region,
        kb_mode=payload.kb_mode if payload.kb_mode in ("none", "documents", "url") else "none",
        kb_url=payload.kb_url.strip(),
    )
    store.add_event(
        bot["id"], "embedded_signup", "ok",
        f"event={payload.event or 'unspecified'} coexistence={coexistence}",
    )
    # Teach the portal which container serves this number before any customer message.
    await portal.register_number(bot)

    steps, status = await _run_post_steps(
        bot, token, pin=payload.pin, region=region,
    )
    return {
        "bot": _public_bot(store.get_bot(bot["id"]) or bot),
        "steps": steps,
        "onboarding_status": status,
        "billing": _billing_info(),
        "whatsapp_manager_url": WHATSAPP_MANAGER_URL,
    }


@router.post("/bots/{bot_id}/finish-onboarding")
async def finish_onboarding(bot_id: str, payload: FinishOnboarding) -> Dict[str, Any]:
    """Re-run subscribe/credit/register with the stored token.

    Covers the real failure modes: a registration that hit the 72-hour lockout, a
    Solution Partner credit line added after the fact, or a webhook subscription that
    failed on a transient Meta error. No popup, no new code.
    """
    await _require_paid()
    bot = _require_bot(bot_id)
    token = _bot_token(bot)
    if not token:
        raise HTTPException(
            status_code=422,
            detail="No business token stored for this bot. Re-run Embedded Signup.",
        )
    pin = payload.pin.strip()
    if not pin:
        try:
            pin = secrets.decrypt(bot.get("registration_pin_enc") or "")
        except secrets.SecretsUnavailable:
            pin = ""
    region = payload.data_localization_region.strip().upper() or (
        bot.get("data_localization_region") or ""
    )
    if pin:
        store.update_bot(bot_id, registration_pin_enc=secrets.encrypt(pin))
    if region:
        store.update_bot(bot_id, data_localization_region=region)

    steps, status = await _run_post_steps(bot, token, pin=pin, region=region)
    return {
        "bot": _public_bot(store.get_bot(bot_id) or bot),
        "steps": steps,
        "onboarding_status": status,
    }


@router.post("/bots/{bot_id}/deregister")
async def deregister(bot_id: str) -> Dict[str, Any]:
    """Take the number out of Cloud API (keeps the number and its history)."""
    bot = _require_bot(bot_id)
    token = _bot_token(bot)
    try:
        await meta.deregister_phone(bot.get("phone_number_id") or "", token)
    except meta.MetaError as exc:
        raise HTTPException(status_code=400, detail=exc.as_dict()) from exc
    store.update_bot(bot_id, registered_at=0, onboarding_status="needs_attention")
    store.add_event(bot_id, "deregister_phone", "ok", "number deregistered")
    return {"deregistered": True, "bot": _public_bot(_require_bot(bot_id))}


# -------------------------------------------------------------------------- webhook


@router.get("/webhook", response_class=PlainTextResponse)
def webhook_verify(request: Request) -> PlainTextResponse:
    params = {key: value for key, value in request.query_params.items()}
    ok, body = webhook.verify_subscription(params)
    if not ok:
        raise HTTPException(status_code=403, detail=body)
    return PlainTextResponse(body)


@router.post("/webhook")
async def webhook_receive(request: Request) -> Dict[str, Any]:
    raw = await request.body()
    signature = request.headers.get("x-hub-signature-256", "")
    try:
        payload = await request.json()
    except Exception:
        raise HTTPException(status_code=400, detail="invalid JSON body")
    if not isinstance(payload, dict):
        raise HTTPException(status_code=400, detail="invalid payload")

    # Portal-forwarded events are already signature-verified upstream; the credential is
    # this container's own instance token, compared in constant time.
    trusted = False
    if (request.headers.get("x-whatsapp-forwarded") or "") == "portal":
        expected = f"Bearer {portal.instance_token()}"
        trusted = bool(portal.instance_token()) and hmac.compare_digest(
            request.headers.get("authorization") or "", expected
        )

    result = await webhook.dispatch(raw, signature, payload, trusted=trusted)
    if result.get("error") == "invalid_signature":
        raise HTTPException(status_code=403, detail="invalid signature")
    return {"status": "ok", **result}


# ------------------------------------------------------------------- data deletion


def _parse_signed_request(value: str, secret: str) -> Dict[str, Any]:
    """Meta ``signed_request``: ``<b64url sig>.<b64url payload>``, HMAC-SHA256."""
    parts = (value or "").split(".", 1)
    if len(parts) != 2 or not secret:
        return {}
    encoded_sig, encoded_payload = parts
    try:
        actual = base64.urlsafe_b64decode(encoded_sig + "=" * (-len(encoded_sig) % 4))
        expected = hmac.new(
            secret.encode("utf-8"), encoded_payload.encode("ascii"), hashlib.sha256
        ).digest()
        if not hmac.compare_digest(expected, actual):
            return {}
        payload = json.loads(
            base64.urlsafe_b64decode(encoded_payload + "=" * (-len(encoded_payload) % 4))
        )
    except Exception:
        return {}
    return payload if isinstance(payload, dict) else {}


@router.post("/data-deletion")
async def data_deletion(request: Request) -> Dict[str, Any]:
    """Meta Data Deletion Request Callback.

    Required by the Platform Terms for apps that use Facebook Login. We hold no data
    keyed by the Facebook app-scoped user id, so the request is acknowledged, recorded,
    and given a human-readable status page — which is what Meta's contract asks for.
    """
    app_secret = (os.environ.get("META_APP_SECRET") or "").strip()
    signed = ""
    try:
        form = await request.form()
        signed = str(form.get("signed_request") or "")
    except Exception:
        signed = ""
    if not signed:
        signed = request.query_params.get("signed_request", "")

    data = _parse_signed_request(signed, app_secret)
    if not data:
        raise HTTPException(status_code=400, detail="invalid signed_request")

    user_id = str(data.get("user_id") or "")
    code = store.create_deletion_request(user_id)
    base = _dashboard_url(request)
    return {
        "url": f"{base}/api/plugins/whatsapp_bots/data-deletion/status?code={code}",
        "confirmation_code": code,
    }


@router.get("/data-deletion/status", response_class=HTMLResponse)
def data_deletion_status(code: str = "") -> HTMLResponse:
    record = store.get_deletion_request(code)
    if record is None:
        return HTMLResponse(
            "<!doctype html><title>Deletion request</title>"
            "<h1>Unknown confirmation code</h1>"
            "<p>No deletion request matches that code.</p>",
            status_code=404,
        )
    created = time.strftime("%Y-%m-%d %H:%M UTC", time.gmtime(record.get("created_at") or 0))
    return HTMLResponse(
        "<!doctype html><html><head><meta charset='utf-8'>"
        "<title>Data deletion request</title></head><body>"
        "<h1>Data deletion request received</h1>"
        f"<p><strong>Confirmation code:</strong> {record['code']}</p>"
        f"<p><strong>Received:</strong> {created}</p>"
        f"<p><strong>Status:</strong> {record['status']}</p>"
        "<p>This application stores WhatsApp bot configuration keyed by WhatsApp phone "
        "number identifiers, not by Facebook user identifiers. A deletion request for a "
        "Facebook account therefore has no matching records here, and the request is "
        "recorded as completed. To delete a bot and its conversation history, an agency "
        "administrator removes the bot from the WhatsApp Bots dashboard.</p>"
        "</body></html>"
    )


# -------------------------------------------------------------------------- preview


@router.post("/bots/{bot_id}/preview")
async def preview_reply(bot_id: str, payload: PreviewRequest) -> Dict[str, Any]:
    await _require_paid()
    bot = _require_bot(bot_id)
    hits = kb.retrieve(bot["id"], payload.text, limit=4)
    context = kb.format_context(hits)
    try:
        text, handoff = await asyncio.to_thread(
            engine.generate_reply,
            bot,
            user_text=payload.text,
            history=[],
            hits=hits,
            kb_context=context,
        )
    except engine.ReplyError as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
    return {"reply": text, "handoff": handoff, "sources": [hit.get("doc_id") for hit in hits]}
