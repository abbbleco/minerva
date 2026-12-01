-- 049: WhatsApp bots billing — per-instance auth, usage mirror, and a ledger kind.
--
-- The tenant container meters delivered messages locally (SQLite) and reports ABSOLUTE
-- counts per period. The portal reconciles the delta against what it already stored and
-- debits the SAME credit balance the subscription funds, so WhatsApp spend lands on the
-- existing subscription instead of a second billing system.
--
-- Auth: each agency agent row holds a sha256 of a per-container token. The container
-- presents the raw token; the portal hashes it and looks the row up. A service-role key
-- never reaches a tenant container.
--
-- Safe to re-run.

BEGIN;

-- =====================================================================
-- Per-instance credential on the existing agent registry
-- =====================================================================

ALTER TABLE agency_agents ADD COLUMN IF NOT EXISTS instance_token_hash text;
ALTER TABLE agency_agents ADD COLUMN IF NOT EXISTS instance_token_created_at timestamptz;

CREATE UNIQUE INDEX IF NOT EXISTS agency_agents_instance_token_hash_idx
  ON agency_agents (instance_token_hash)
  WHERE instance_token_hash IS NOT NULL;

-- =====================================================================
-- whatsapp_usage — portal-side mirror of the container's counters
-- =====================================================================

CREATE TABLE IF NOT EXISTS whatsapp_usage (
  id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_id         uuid NOT NULL REFERENCES agencies(id) ON DELETE CASCADE,
  -- Container-local bot id; the portal never needs to resolve it to anything else.
  bot_id            text NOT NULL,
  phone_number_id   text NOT NULL DEFAULT '',
  period            text NOT NULL,
  category          text NOT NULL DEFAULT '',
  pricing_type      text NOT NULL DEFAULT '',
  subtype           text NOT NULL DEFAULT '',
  messages          integer NOT NULL DEFAULT 0,
  created_at        timestamptz NOT NULL DEFAULT now(),
  updated_at        timestamptz NOT NULL DEFAULT now(),
  UNIQUE (agency_id, bot_id, period, category, pricing_type, subtype)
);

CREATE INDEX IF NOT EXISTS whatsapp_usage_agency_period_idx
  ON whatsapp_usage (agency_id, period);

ALTER TABLE whatsapp_usage ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS whatsapp_usage_member_read ON whatsapp_usage;
CREATE POLICY whatsapp_usage_member_read ON whatsapp_usage
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM agency_memberships m
       WHERE m.agency_id = whatsapp_usage.agency_id
         AND m.user_id = auth.uid()
    )
  );

-- =====================================================================
-- Ledger: allow a 'whatsapp' kind
-- =====================================================================

ALTER TABLE agency_credits_ledger
  DROP CONSTRAINT IF EXISTS agency_credits_ledger_kind_check;

ALTER TABLE agency_credits_ledger
  ADD CONSTRAINT agency_credits_ledger_kind_check
  CHECK (kind IN ('grant', 'inference', 'adjustment', 'refund', 'whatsapp'));

CREATE OR REPLACE FUNCTION agency_credits_apply(
  p_agency_id  uuid,
  p_amount     numeric,
  p_kind       text,
  p_model      text  DEFAULT NULL,
  p_tokens     jsonb DEFAULT NULL,
  p_request_id text  DEFAULT NULL
) RETURNS TABLE (balance_after numeric, duplicate boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_balance numeric;
  v_after   numeric;
BEGIN
  IF p_kind NOT IN ('grant', 'inference', 'adjustment', 'refund', 'whatsapp') THEN
    RAISE EXCEPTION 'invalid ledger kind: %', p_kind;
  END IF;

  SELECT a.credits_balance_usd INTO v_balance
    FROM agencies a WHERE a.id = p_agency_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'agency not found: %', p_agency_id;
  END IF;

  v_after := v_balance + p_amount;

  BEGIN
    INSERT INTO agency_credits_ledger
      (agency_id, amount_usd, balance_after, kind, model, tokens, request_id)
    VALUES
      (p_agency_id, p_amount, v_after, p_kind, p_model, p_tokens, p_request_id);
  EXCEPTION WHEN unique_violation THEN
    RETURN QUERY SELECT v_balance, true;
    RETURN;
  END;

  UPDATE agencies
     SET credits_balance_usd = v_after,
         updated_at = now()
   WHERE id = p_agency_id;

  RETURN QUERY SELECT v_after, false;
END;
$$;

REVOKE ALL ON FUNCTION agency_credits_apply(uuid, numeric, text, text, jsonb, text) FROM PUBLIC;

COMMIT;
