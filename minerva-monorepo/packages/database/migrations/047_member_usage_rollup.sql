-- 047: Per-member usage rollup for the agency owner's team view.
--
-- Migration 043 attributes each inference debit to the key's creator. The portal
-- previously summed one ledger query per member, which could show dollars but not
-- requests or tokens and could not account for unattributed rows. This RPC returns
-- all members plus the NULL (unattributed/pool) bucket in one indexed aggregate,
-- so the owner can see who spends most and compare attributed vs pool usage.
--
-- Read-only, SECURITY DEFINER, revoked from PUBLIC: only the service-role portal
-- calls it. Tenant scoping is the caller's responsibility (p_agency_id).

-- Self-contained guard so an install that skipped 043 still applies.
ALTER TABLE agency_credits_ledger
  ADD COLUMN IF NOT EXISTS user_id uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE OR REPLACE FUNCTION agency_member_usage(
  p_agency_id uuid,
  p_since     timestamptz
) RETURNS TABLE (
  user_id            uuid,
  spend_usd          numeric,
  requests           bigint,
  prompt_tokens      bigint,
  completion_tokens  bigint
) LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT
    l.user_id,
    COALESCE(SUM(ABS(l.amount_usd)), 0) AS spend_usd,
    COUNT(*)::bigint AS requests,
    COALESCE(SUM(CASE WHEN l.tokens ->> 'prompt_tokens' ~ '^[0-9]+(\.[0-9]+)?$'
                      THEN (l.tokens ->> 'prompt_tokens')::numeric ELSE 0 END), 0)::bigint
      AS prompt_tokens,
    COALESCE(SUM(CASE WHEN l.tokens ->> 'completion_tokens' ~ '^[0-9]+(\.[0-9]+)?$'
                      THEN (l.tokens ->> 'completion_tokens')::numeric ELSE 0 END), 0)::bigint
      AS completion_tokens
  FROM agency_credits_ledger l
  WHERE l.agency_id = p_agency_id
    AND l.kind = 'inference'
    AND l.created_at >= p_since
  GROUP BY l.user_id;
$$;

REVOKE ALL ON FUNCTION agency_member_usage(uuid, timestamptz) FROM PUBLIC;
