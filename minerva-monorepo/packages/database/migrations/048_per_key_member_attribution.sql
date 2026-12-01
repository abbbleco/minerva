-- 048: Attribute a machine key to the member who USES it, not the one who minted it.
--
-- An owner/manager can provision a laptop for another team member. Until now the
-- router attributed every debit to `agency_api_keys.created_by` (the approver),
-- so "who spends most" pointed at the wrong person and the wrong seat cap applied.
-- `attributed_user_id` is the person the key bills to; the router resolves
-- memberUserId from it and falls back to created_by for old rows.
--
-- Backfill keeps existing behaviour: every attributed key follows its creator.
-- Reassigning a key affects FUTURE debits only — the ledger row is immutable.

ALTER TABLE agency_api_keys
  ADD COLUMN IF NOT EXISTS attributed_user_id uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL;

UPDATE agency_api_keys
   SET attributed_user_id = created_by
 WHERE attributed_user_id IS NULL AND created_by IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_api_keys_attributed_user
  ON agency_api_keys (agency_id, attributed_user_id)
  WHERE attributed_user_id IS NOT NULL;
