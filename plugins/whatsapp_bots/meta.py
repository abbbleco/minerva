"""Meta WhatsApp Business Platform (Cloud API) client.

Only the calls this product needs: Embedded Signup code exchange, WABA discovery,
app subscription, phone-number registration, message send, read receipts, and
``X-Hub-Signature-256`` verification.

The gateway already ships ``gateway/platforms/whatsapp_cloud.py`` for the *single-tenant*
case (env-configured, one phone number per process, its own aiohttp listener). That
adapter is untouched: bots here are per-agency rows in a database, many per container,
and they share one webhook endpoint. Reusing the adapter would force one gateway
platform instance per bot, which the platform registry does not support.
"""

from __future__ import annotations

import hashlib
import hmac
import os
from typing import Any, Dict, List, Optional

DEFAULT_GRAPH_VERSION = "v27.0"
_GRAPH_ROOT = "https://graph.facebook.com"

# Countries Meta supports for data-at-rest localisation on a business phone number.
# South Africa is on the list, which matters for ABBBLE's home market.
SUPPORTED_DATA_REGIONS = frozenset({
    "AU", "ID", "IN", "JP", "SG", "KR",   # APAC
    "DE", "CH", "GB",                     # Europe
    "BR",                                 # LATAM
    "BH", "ZA", "AE",                     # MEA
    "CA",                                 # NORAM
})

REQUIRED_SCOPES = ("whatsapp_business_management", "whatsapp_business_messaging")


class MetaError(RuntimeError):
    """A Graph API failure with enough detail to show the operator."""

    def __init__(self, message: str, *, status: int = 0, code: Optional[int] = None,
                 kind: str = "", fbtrace_id: str = "") -> None:
        super().__init__(message)
        self.status = status
        self.code = code
        self.kind = kind
        self.fbtrace_id = fbtrace_id

    def as_dict(self) -> Dict[str, Any]:
        return {
            "message": str(self), "status": self.status, "code": self.code,
            "type": self.kind, "fbtrace_id": self.fbtrace_id,
        }


def graph_version() -> str:
    return (os.environ.get("META_GRAPH_VERSION") or DEFAULT_GRAPH_VERSION).strip()


def _url(path: str) -> str:
    return f"{_GRAPH_ROOT}/{graph_version()}/{path.lstrip('/')}"


def _raise_for(payload: Any, status: int) -> None:
    if not isinstance(payload, dict):
        return
    error = payload.get("error")
    if not isinstance(error, dict):
        return
    message = str(error.get("message") or "Meta Graph API error")
    raise MetaError(
        message,
        status=status,
        code=error.get("code") if isinstance(error.get("code"), int) else None,
        kind=str(error.get("type") or ""),
        fbtrace_id=str(error.get("fbtrace_id") or ""),
    )


async def _request(
    method: str, path: str, *, params: Optional[Dict[str, Any]] = None,
    json_body: Optional[Dict[str, Any]] = None, token: str = "",
    timeout: float = 30.0,
) -> Dict[str, Any]:
    import httpx

    headers = {"Accept": "application/json"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    if json_body is not None:
        headers["Content-Type"] = "application/json"
    query = {k: v for k, v in (params or {}).items() if v is not None}
    async with httpx.AsyncClient(timeout=httpx.Timeout(timeout, connect=10.0)) as client:
        response = await client.request(
            method, _url(path), params=query or None, json=json_body, headers=headers
        )
    try:
        payload = response.json()
    except ValueError:
        payload = {}
    if response.status_code >= 400:
        _raise_for(payload, response.status_code)
        raise MetaError(
            f"Meta Graph API returned HTTP {response.status_code}",
            status=response.status_code,
        )
    _raise_for(payload, response.status_code)
    return payload if isinstance(payload, dict) else {"data": payload}


# --------------------------------------------------------------- embedded signup


def embedded_signup_config() -> Dict[str, str]:
    """Partner app identifiers the browser needs for ``FB.login``."""
    return {
        "app_id": (os.environ.get("META_APP_ID") or "").strip(),
        "config_id": (os.environ.get("META_CONFIG_ID") or "").strip(),
        "graph_version": graph_version(),
    }


async def exchange_code(code: str, *, app_id: str = "", app_secret: str = "") -> Dict[str, Any]:
    """Trade an Embedded Signup ``code`` for a business integration system-user token.

    Returns ``{access_token, expires_in, token_type}``. The code is only valid for five
    minutes, so the caller must exchange it immediately after the popup closes.
    """
    resolved_id = (app_id or os.environ.get("META_APP_ID") or "").strip()
    resolved_secret = (app_secret or os.environ.get("META_APP_SECRET") or "").strip()
    if not resolved_id or not resolved_secret:
        raise MetaError(
            "Embedded Signup needs META_APP_ID and META_APP_SECRET on this instance."
        )
    if not (code or "").strip():
        raise MetaError("Embedded Signup returned no authorization code.")
    payload = await _request(
        "GET", "oauth/access_token",
        params={
            "client_id": resolved_id,
            "client_secret": resolved_secret,
            "code": code.strip(),
        },
    )
    token = str(payload.get("access_token") or "")
    if not token:
        raise MetaError(
            "Meta did not return an access token for this signup code. The code expires "
            "after 5 minutes — run Embedded Signup again and finish the flow."
        )
    expires_in = payload.get("expires_in")
    return {
        "access_token": token,
        "expires_in": int(expires_in) if isinstance(expires_in, (int, float)) else 0,
        "token_type": str(payload.get("token_type") or "bearer"),
    }


async def debug_token(token: str) -> Dict[str, Any]:
    """Inspect a token (scopes, expiry, granular targets) using the partner app token."""
    app_id = (os.environ.get("META_APP_ID") or "").strip()
    app_secret = (os.environ.get("META_APP_SECRET") or "").strip()
    if not app_id or not app_secret:
        return {}
    return await _request(
        "GET", "debug_token",
        params={"input_token": token},
        token=f"{app_id}|{app_secret}",
    )


# ------------------------------------------------------------------- WABA / phone


async def list_phone_numbers(waba_id: str, token: str) -> List[Dict[str, Any]]:
    payload = await _request(
        "GET", f"{waba_id}/phone_numbers",
        params={"fields": "id,display_phone_number,verified_name,quality_rating,status_name"},
        token=token,
    )
    data = payload.get("data")
    return [row for row in data if isinstance(row, dict)] if isinstance(data, list) else []


async def get_phone_number(phone_number_id: str, token: str) -> Dict[str, Any]:
    return await _request(
        "GET", phone_number_id,
        params={"fields": "id,display_phone_number,verified_name,quality_rating,status_name"},
        token=token,
    )


async def subscribe_app(waba_id: str, token: str) -> Dict[str, Any]:
    """Subscribe this app to the WABA so message webhooks start arriving."""
    return await _request("POST", f"{waba_id}/subscribed_apps", token=token)


async def list_subscribed_apps(waba_id: str, token: str) -> List[Dict[str, Any]]:
    payload = await _request("GET", f"{waba_id}/subscribed_apps", token=token)
    data = payload.get("data")
    return [row for row in data if isinstance(row, dict)] if isinstance(data, list) else []


async def register_phone(
    phone_number_id: str, token: str, pin: str, *, data_localization_region: str = "",
) -> Dict[str, Any]:
    """Register the number for Cloud API (required once, with a 6-digit PIN).

    Skip this for coexistence onboarding — a WhatsApp Business app number is already
    registered and Meta shares the existing Messaging account instead.
    """
    cleaned = str(pin or "").strip()
    if not (cleaned.isdigit() and len(cleaned) == 6):
        raise MetaError("The registration PIN must be exactly 6 digits.")
    region = (data_localization_region or "").strip().upper()
    if region and region not in SUPPORTED_DATA_REGIONS:
        raise MetaError(
            f"{region} is not a supported data-localisation region. "
            f"Supported: {', '.join(sorted(SUPPORTED_DATA_REGIONS))}."
        )
    body: Dict[str, Any] = {"messaging_product": "whatsapp", "pin": cleaned}
    if region:
        body["data_localization_region"] = region
    return await _request("POST", f"{phone_number_id}/register", json_body=body, token=token)


async def deregister_phone(phone_number_id: str, token: str) -> Dict[str, Any]:
    """Make the number unusable with Cloud API until registered again."""
    return await _request("POST", f"{phone_number_id}/deregister", token=token)


async def share_credit_line(
    credit_line_id: str, waba_id: str, currency: str, system_token: str,
) -> Dict[str, Any]:
    """Solution Partners only: attach the partner credit line to the customer's WABA."""
    return await _request(
        "POST", f"{credit_line_id}/whatsapp_credit_sharing_and_attach",
        params={"waba_currency": (currency or "USD").upper(), "waba_id": waba_id},
        token=system_token,
    )


def token_problems(
    debug_payload: Dict[str, Any], *, expected_app_id: str = "",
    required: tuple = REQUIRED_SCOPES,
) -> List[str]:
    """Why this business token is unusable, as operator-readable sentences.

    Meta's own failure mode here is silent: a token minted for another app, or missing
    ``whatsapp_business_messaging``, still looks like a success at exchange time and only
    fails on the first send.
    """
    data = (debug_payload or {}).get("data")
    if not isinstance(data, dict) or not data:
        return ["Meta returned no details for the business token."]
    problems: List[str] = []
    if not data.get("is_valid", False):
        problems.append("Meta reports the business token as invalid.")
    app_id = str(data.get("app_id") or "")
    if expected_app_id and app_id and app_id != str(expected_app_id):
        problems.append(
            f"The token was issued to app {app_id}, not to this instance's META_APP_ID."
        )
    scopes = data.get("scopes")
    # ``debug_token`` omits ``scopes`` for some token shapes. Absence is not proof of a
    # missing permission, and failing closed here would block a legitimate onboarding —
    # so the scope check only runs when Meta actually reported a list.
    if isinstance(scopes, list) and scopes:
        missing = [scope for scope in required if scope not in scopes]
        if missing:
            problems.append(
                "The token is missing required permissions: " + ", ".join(missing) + "."
            )
    return problems


def token_expiry(debug_payload: Dict[str, Any]) -> int:
    """Unix expiry from ``debug_token`` (0 = non-expiring)."""
    data = (debug_payload or {}).get("data")
    if not isinstance(data, dict):
        return 0
    expires = data.get("expires_at")
    return int(expires) if isinstance(expires, (int, float)) and expires > 0 else 0


# ------------------------------------------------------------------------ sending


def _text_payload(to: str, body: str, *, preview_url: bool = False) -> Dict[str, Any]:
    return {
        "messaging_product": "whatsapp",
        "recipient_type": "individual",
        "to": to,
        "type": "text",
        "text": {"body": body, "preview_url": bool(preview_url)},
    }


async def send_text(
    phone_number_id: str, token: str, to: str, body: str, *, preview_url: bool = False,
) -> Dict[str, Any]:
    return await _request(
        "POST", f"{phone_number_id}/messages",
        json_body=_text_payload(to, body, preview_url=preview_url), token=token,
    )


async def send_template(
    phone_number_id: str, token: str, to: str, name: str, language: str = "en_US",
    components: Optional[List[Dict[str, Any]]] = None,
) -> Dict[str, Any]:
    payload: Dict[str, Any] = {
        "messaging_product": "whatsapp",
        "to": to,
        "type": "template",
        "template": {"name": name, "language": {"code": language}},
    }
    if components:
        payload["template"]["components"] = components
    return await _request("POST", f"{phone_number_id}/messages", json_body=payload, token=token)


async def mark_read(phone_number_id: str, token: str, message_id: str) -> None:
    """Best-effort blue ticks; a failure must never block the reply."""
    await _request(
        "POST", f"{phone_number_id}/messages",
        json_body={
            "messaging_product": "whatsapp",
            "status": "read",
            "message_id": message_id,
        },
        token=token,
    )


async def verify_credentials(phone_number_id: str, token: str) -> Dict[str, Any]:
    return await get_phone_number(phone_number_id, token)


# ---------------------------------------------------------------------- signatures


def verify_signature(app_secret: str, raw_body: bytes, header_value: str) -> bool:
    """``X-Hub-Signature-256`` check. Missing secret or header is a hard fail."""
    secret = (app_secret or "").strip()
    header = (header_value or "").strip()
    if not secret or not header.startswith("sha256="):
        return False
    expected = "sha256=" + hmac.new(
        secret.encode("utf-8"), raw_body or b"", hashlib.sha256
    ).hexdigest()
    return hmac.compare_digest(expected, header)
