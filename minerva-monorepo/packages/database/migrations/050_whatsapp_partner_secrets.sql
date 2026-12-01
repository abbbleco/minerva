-- 050: WhatsApp partner credentials move to the portal.
--
-- Containers must never hold META_APP_SECRET, the system-user token, or the credit-line id.
-- The portal now performs the code exchange, the credit-line share, and webhook signature
-- verification, then forwards verified events to the owning container.
--
-- Forwarding needs the container's raw instance token (the container authenticates the
-- portal with it), so the portal keeps an AES-256-GCM ciphertext alongside the hash used
-- for inbound auth. Key: WHATSAPP_TOKEN_ENC_KEY (base64, 32 bytes) in the portal env.
--
-- Safe to re-run.

BEGIN;

ALTER TABLE agency_agents ADD COLUMN IF NOT EXISTS instance_token_enc text;

-- phone_number_id -> the container that serves it. Written by the container when a bot is
-- created or onboarded; the portal reads it to route webhooks and account events.
CREATE TABLE IF NOT EXISTS whatsapp_numbers (
  phone_number_id  text PRIMARY KEY,
  agency_id        uuid NOT NULL REFERENCES agencies(id) ON DELETE CASCADE,
  agent_id         uuid REFERENCES agency_agents(id) ON DELETE CASCADE,
  bot_id           text NOT NULL DEFAULT '',
  waba_id          text NOT NULL DEFAULT '',
  created_at       timestamptz NOT NULL DEFAULT now(),
  updated_at       timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS whatsapp_numbers_agency_idx ON whatsapp_numbers (agency_id);
CREATE INDEX IF NOT EXISTS whatsapp_numbers_waba_idx ON whatsapp_numbers (waba_id);

ALTER TABLE whatsapp_numbers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS whatsapp_numbers_member_read ON whatsapp_numbers;
CREATE POLICY whatsapp_numbers_member_read ON whatsapp_numbers
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM agency_memberships m
       WHERE m.agency_id = whatsapp_numbers.agency_id
         AND m.user_id = auth.uid()
    )
  );

COMMIT;
