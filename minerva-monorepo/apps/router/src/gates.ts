/**
 * Pre-call gates. Pure: no I/O, no clock, no randomness — so the 402 matrix is unit-testable
 * and the stub router can script every branch without a database.
 *
 * STRICT CONTRACT (owner decision 2026-12-01)
 * -------------------------------------------
 * Billing enforcement is mandatory for every agency. A failed *read* of a balance or a
 * spend allowance is NOT a reason to serve the request: an unmetered inference call is a
 * real cost to the platform, and "the read failed" is not consent to spend. Gates deny
 * with a dedicated `*_unavailable` code when the state cannot be verified.
 *
 * The one exception is a genuinely free model: it costs $0, so an unverifiable or empty
 * balance is irrelevant. This is a cost fact, not a fail-open policy.
 *
 * `quota === undefined` means "this gate does not apply to this endpoint" (embeddings);
 * `quota === null` means "the read failed". Callers MUST distinguish the two.
 */

import type { CatalogEntry } from './catalog.js';

export type BillingState = 'active' | 'free' | 'past_due' | 'expired';
// Mirrors PlanId in @minerva/billing: canonical portal tiers (plus/super/ultra) plus the
// legacy agency rows those gates still accept. Kept local so this module stays
// dependency-free; the only rule is `plan !== 'free'` means paid.
export type Plan = 'free' | 'plus' | 'super' | 'ultra' | 'agency';

export type QuotaReading = { used: number; limit: number };

export type GateInput = {
  billingState: BillingState;
  plan: Plan;
  /** USD. `null` = the read failed -> paid models are denied. */
  balanceUsd: number | null;
  /** `undefined` = gate not applicable; `null` = the read failed -> denied. */
  quota: QuotaReading | null | undefined;
  /** Resolved catalog entry, or `null` when the model is unknown. */
  model: CatalogEntry | null;
};

export type DenialCode =
  | 'billing_required'
  | 'upgrade_required'
  | 'credits_exhausted'
  | 'credits_unavailable'
  | 'quota_exceeded'
  | 'quota_unavailable'
  | 'unknown_model';

export type Denial = {
  status: 402 | 400;
  code: DenialCode;
  message: string;
  /** Suggested wire IDs; present for `upgrade_required` and `unknown_model`. */
  allowedModels?: string[];
};

/**
 * Evaluate gates in plan order: billing -> model tier -> credits -> quota.
 * Returns `null` when the request may proceed.
 */
export function evaluateGates(input: GateInput, freeModels: readonly string[]): Denial | null {
  if (input.billingState === 'expired' || input.billingState === 'past_due') {
    return {
      status: 402,
      code: 'billing_required',
      message: `Subscription is ${input.billingState}. Update billing to continue.`,
    };
  }

  if (input.model === null) {
    return {
      status: 400,
      code: 'unknown_model',
      message: 'Model is not in the Minerva catalog.',
    };
  }

  const isPaid = input.plan !== 'free';
  if (!isPaid && !input.model.free) {
    return {
      status: 402,
      code: 'upgrade_required',
      message: `The free plan is limited to free models. "${input.model.wireId}" requires a paid plan.`,
      allowedModels: [...freeModels],
    };
  }

  // A free model costs $0: an empty OR unverifiable balance cannot exhaust it. Without the
  // `!model.free` guard the free tier is unusable at zero balance. Found by the first live
  // e2e run (free chat returned credits_exhausted), not by review.
  if (!input.model.free) {
    if (input.balanceUsd === null) {
      return {
        status: 402,
        code: 'credits_unavailable',
        message: 'Unable to verify inference credits. Retry shortly or contact support.',
      };
    }
    if (input.balanceUsd <= 0) {
      return {
        status: 402,
        code: 'credits_exhausted',
        message: 'Inference credits exhausted. Top up or wait for the monthly grant.',
      };
    }
  }

  // The member allowance applies to every call, including free models. An unreadable
  // allowance is denied: mandatory strict enforcement for all agencies.
  if (input.quota === null) {
    return {
      status: 402,
      code: 'quota_unavailable',
      message: 'Unable to verify your spend allowance. Retry shortly or contact your agency owner.',
    };
  }
  if (input.quota !== undefined && input.quota.used >= input.quota.limit) {
    return {
      status: 402,
      code: 'quota_exceeded',
      message: `Monthly quota reached (${input.quota.used}/${input.quota.limit}).`,
    };
  }

  return null;
}
