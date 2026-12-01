-- 046: Strict spend caps (owner decision 2026-12-01).
--
-- The router checks the member allowance before calling the upstream, but the
-- response is billed after the response is sent. Under concurrency several calls
-- can pass that pre-check before any debit lands. This migration makes the debit
-- itself enforce the cap under the same row lock that serialises the balance:
-- a debit that would take the member past their monthly allowance is refused,
-- so the ledger can never record over-cap spend.
--
-- Strict is mandatory: there is no per-agency opt-out flag. Keys without member
-- attribution (guests, legacy) carry p_member_cap = NULL and keep pool behaviour.

-- Self-contained: 043 adds these columns, but an install that skipped it still
-- needs this migration to apply cleanly.
ALTER TABLE agency_memberships
  ADD COLUMN IF NOT EXISTS monthly_spend_cap_usd numeric(14,2) NULL;
ALTER TABLE agency_credits_ledger
  ADD COLUMN IF NOT EXISTS user_id uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE OR REPLACE FUNCTION agency_credits_apply_capped(
  p_agency_id  uuid,
  p_amount     numeric,
  p_kind       text,
  p_model      text   DEFAULT NULL,
  p_tokens     jsonb  DEFAULT NULL,
  p_request_id text   DEFAULT NULL,
  p_user_id    uuid   DEFAULT NULL,
  p_member_cap numeric DEFAULT NULL
) RETURNS TABLE (balance_after numeric, duplicate boolean, cap_exceeded boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_balance numeric;
  v_after   numeric;
  v_used    numeric;
BEGIN
  IF p_kind NOT IN ('grant', 'inference', 'adjustment', 'refund') THEN
    RAISE EXCEPTION 'invalid ledger kind: %', p_kind;
  END IF;

  SELECT a.credits_balance_usd INTO v_balance
    FROM agencies a WHERE a.id = p_agency_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'agency not found: %', p_agency_id;
  END IF;

  -- Idempotency: a retried request (or a stream settled twice) is not a new debit
  -- and must never be counted against the cap a second time.
  IF p_request_id IS NOT NULL AND EXISTS (
    SELECT 1 FROM agency_credits_ledger l
     WHERE l.agency_id = p_agency_id AND l.request_id = p_request_id
  ) THEN
    RETURN QUERY SELECT v_balance, true, false;
    RETURN;
  END IF;

  -- Cap check inside the locked transaction. Uses the same month boundary and
  -- attribution rule as the router's pre-call read so both agree on "used".
  IF p_amount < 0 AND p_user_id IS NOT NULL AND p_member_cap IS NOT NULL THEN
    SELECT COALESCE(SUM(ABS(l.amount_usd)), 0) INTO v_used
      FROM agency_credits_ledger l
     WHERE l.agency_id = p_agency_id
       AND l.user_id = p_user_id
       AND l.kind = 'inference'
       AND l.created_at >= date_trunc('month', now());

    IF v_used + (-p_amount) > p_member_cap THEN
      -- No ledger row, no balance change: the ledger cannot exceed the cap.
      RETURN QUERY SELECT v_balance, false, true;
      RETURN;
    END IF;
  END IF;

  v_after := v_balance + p_amount;

  BEGIN
    INSERT INTO agency_credits_ledger
      (agency_id, amount_usd, balance_after, kind, model, tokens, request_id, user_id)
    VALUES
      (p_agency_id, p_amount, v_after, p_kind, p_model, p_tokens, p_request_id, p_user_id);
  EXCEPTION WHEN unique_violation THEN
    -- Concurrent identical request_id won the insert first.
    RETURN QUERY SELECT v_balance, true, false;
    RETURN;
  END;

  UPDATE agencies
     SET credits_balance_usd = v_after,
         updated_at = now()
   WHERE id = p_agency_id;

  RETURN QUERY SELECT v_after, false, false;
END;
$$;

REVOKE ALL ON FUNCTION agency_credits_apply_capped(uuid, numeric, text, text, jsonb, text, uuid, numeric) FROM PUBLIC;
