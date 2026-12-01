/** Pure formatting/ranking helpers for the owner's per-member spend view. */

export interface SpendRow {
  id: string;
  label: string;
  role: string;
  spendUsd: number;
  requests: number;
  promptTokens: number;
  completionTokens: number;
  capUsd: number | null;
}

/** Highest spender first; equal spend keeps roster (caller) order. */
export function rankBySpend(rows: readonly SpendRow[]): SpendRow[] {
  return rows
    .map((row, index) => ({ row, index }))
    .sort((a, b) => b.row.spendUsd - a.row.spendUsd || a.index - b.index)
    .map((entry) => entry.row);
}

/** Percentage of agency inference spend, clamped to 0..100. */
export function shareOfTotal(spendUsd: number, totalUsd: number): number {
  if (!(totalUsd > 0)) return 0;
  return Math.min(100, Math.max(0, (spendUsd / totalUsd) * 100));
}

/** Compact token count for a table cell (1.2k / 3.4M). */
export function formatTokens(value: number): string {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}k`;
  return String(value);
}
