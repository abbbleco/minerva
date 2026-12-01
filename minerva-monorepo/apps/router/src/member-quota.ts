/**
 * Per-member spend allowances: resolution for the gate input.
 *
 * Seats are free; owners/managers set a monthly USD allowance per seat that
 * draws against the agency balance (`agency_memberships.monthly_spend_cap_usd`,
 * NULL = no individual cap). This module answers "what has this member spent
 * this month against what cap" from the attributed ledger rows
 * (`agency_credits_ledger.user_id`, migration 043; pre-migration rows are
 * unattributed and excluded, never guessed).
 *
 * STRICT (owner decision 2026-12-01): any unreadable state is reported as an
 * error and the caller denies the request. There is no per-agency opt-out —
 * billing enforcement is mandatory for every agency. Callers must distinguish
 * "no cap applies" from "cap state could not be verified".
 */

import { createServerClient } from "@minerva/database";
import type { QuotaReading } from './gates.js';

export type MemberQuotaResult =
  | { state: 'uncapped' }
  | { state: 'ok'; quota: QuotaReading }
  | { state: 'error'; reason: string };

function monthStartIso(now = new Date()): string {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
}

/**
 * `{ used, limit }` for a member's allowance, or `uncapped` when no cap applies.
 * A $0 cap is meaningful (seat paused) and is returned, not treated as absent.
 */
export async function readMemberQuota(
  agencyId: string,
  memberUserId: string | null | undefined,
  now = new Date(),
): Promise<MemberQuotaResult> {
  // Agency-pool keys (guests, legacy) have no member attribution: no cap applies.
  if (!agencyId || !memberUserId) return { state: 'uncapped' };

  try {
    const client = createServerClient();
    const { data: membership, error: mErr } = await client
      .from("agency_memberships")
      .select("monthly_spend_cap_usd")
      .eq("agency_id", agencyId)
      .eq("user_id", memberUserId)
      .eq("status", "active")
      .maybeSingle();
    if (mErr) return { state: 'error', reason: mErr.message };

    const row = membership as { monthly_spend_cap_usd?: number | string | null } | null;
    if (!row) return { state: 'error', reason: 'membership not found' };
    if (row.monthly_spend_cap_usd === null || row.monthly_spend_cap_usd === undefined) {
      return { state: 'uncapped' };
    }
    const limit = Number(row.monthly_spend_cap_usd);
    if (!Number.isFinite(limit) || limit < 0) {
      return { state: 'error', reason: 'invalid allowance' };
    }

    const { data: rows, error: lErr } = await client
      .from("agency_credits_ledger")
      .select("amount_usd")
      .eq("agency_id", agencyId)
      .eq("user_id", memberUserId)
      .eq("kind", "inference")
      .gte("created_at", monthStartIso(now));
    if (lErr) return { state: 'error', reason: lErr.message };

    const used = Math.abs(
      ((rows ?? []) as Array<{ amount_usd: number | string }>).reduce(
        (sum, r) => sum + Number(r.amount_usd),
        0,
      ),
    );
    return { state: 'ok', quota: { used, limit } };
  } catch (err) {
    return { state: 'error', reason: err instanceof Error ? err.message : String(err) };
  }
}
