"""WhatsApp bots for agencies — Meta WhatsApp Business Platform (Cloud API) SaaS layer.

This plugin is deliberately separate from ``plugins/platforms/whatsapp`` (the Baileys
bridge that lets an operator drive *their own* Minerva over WhatsApp). Bots here are a
different product: a business's customer-support agent, onboarded through Meta Embedded
Signup, grounded in that business's knowledge base.

Layout:
    store.py     SQLite (bots, knowledge base, messages, onboarding states)
    secrets.py   Fernet-at-rest credentials (access tokens, app secrets)
    meta.py      Graph API client + X-Hub-Signature-256 verification
    kb.py        knowledge base ingest (text / URL) and FTS5 retrieval
    engine.py    grounded reply generation
    webhook.py   Meta webhook dispatch (tenant resolution, dedupe, send)
    dashboard/   FastAPI router + no-build dashboard tab
"""

__version__ = "1.0.0"
