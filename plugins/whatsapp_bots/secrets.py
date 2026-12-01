"""Credential encryption for tenant WhatsApp secrets.

Access tokens and app secrets are written as Fernet ciphertext, never plaintext, and
the key lives beside the database as a 0600 file (or arrives as
``WHATSAPP_BOTS_SECRET_KEY`` on a hosted deployment where key management is external).

The vault store in ``agent.vault_store`` is for browser-autofill items and models a
different shape; this module stays deliberately small so the bot tables can be read by
an operator without pulling in the vault's item semantics.
"""

from __future__ import annotations

import os
from pathlib import Path
from typing import Optional

_ENV_KEY = "WHATSAPP_BOTS_SECRET_KEY"
_PREFIX = "fernet:v1:"


class SecretsUnavailable(RuntimeError):
    """Raised when the ``cryptography`` package (or a writable key location) is missing."""


def _key_path() -> Path:
    from hermes_constants import get_hermes_home

    return get_hermes_home() / "whatsapp_bots" / ".key"


def _read_env_key() -> Optional[bytes]:
    raw = (os.environ.get(_ENV_KEY) or "").strip()
    return raw.encode("ascii") if raw else None


def _load_or_create_key() -> bytes:
    env_key = _read_env_key()
    if env_key:
        return env_key
    path = _key_path()
    if path.exists():
        return path.read_bytes().strip()
    try:
        from cryptography.fernet import Fernet
    except ImportError as exc:  # pragma: no cover - dependency is part of the core install
        raise SecretsUnavailable(
            "The 'cryptography' package is required to store WhatsApp credentials."
        ) from exc
    key = Fernet.generate_key()
    path.parent.mkdir(parents=True, exist_ok=True)
    try:
        os.chmod(path.parent, 0o700)
    except OSError:
        pass
    tmp = path.with_suffix(".tmp")
    tmp.write_bytes(key)
    try:
        os.chmod(tmp, 0o600)
    except OSError:
        pass
    os.replace(tmp, path)
    return key


def _fernet():
    try:
        from cryptography.fernet import Fernet
    except ImportError as exc:  # pragma: no cover
        raise SecretsUnavailable(
            "The 'cryptography' package is required to store WhatsApp credentials."
        ) from exc
    return Fernet(_load_or_create_key())


def encrypt(plaintext: str) -> str:
    """Encrypt a secret for storage. Empty input stays empty (no token configured)."""
    value = (plaintext or "").strip()
    if not value:
        return ""
    return _PREFIX + _fernet().encrypt(value.encode("utf-8")).decode("ascii")


def decrypt(ciphertext: str) -> str:
    """Decrypt a stored secret. Legacy/plaintext values are returned unchanged."""
    value = (ciphertext or "").strip()
    if not value:
        return ""
    if not value.startswith(_PREFIX):
        return value
    try:
        return _fernet().decrypt(value[len(_PREFIX):].encode("ascii")).decode("utf-8")
    except Exception as exc:
        raise SecretsUnavailable(
            "Stored WhatsApp credential could not be decrypted — the key file or "
            f"{_ENV_KEY} no longer matches this database."
        ) from exc


def is_encrypted(value: str) -> bool:
    return (value or "").startswith(_PREFIX)


def preview(ciphertext: str, keep: int = 4) -> str:
    """Last few characters for display; never the whole secret."""
    try:
        plain = decrypt(ciphertext)
    except SecretsUnavailable:
        return "••••"
    if not plain:
        return ""
    if len(plain) <= keep:
        return "•" * len(plain)
    return "•" * 6 + plain[-keep:]
