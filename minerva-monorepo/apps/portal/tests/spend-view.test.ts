import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatTokens, rankBySpend, shareOfTotal, type SpendRow } from '../app/lib/spend-view.js';

function row(id: string, spendUsd: number): SpendRow {
  return { id, label: id, role: 'operator', spendUsd, requests: 0, promptTokens: 0, completionTokens: 0, capUsd: null };
}

test('rankBySpend puts the biggest spender first and keeps input order on ties', () => {
  const ranked = rankBySpend([row('a', 2), row('b', 9), row('c', 9), row('d', 0)]);
  assert.deepEqual(ranked.map((r) => r.id), ['b', 'c', 'a', 'd']);
});

test('shareOfTotal is clamped and safe at zero', () => {
  assert.equal(shareOfTotal(5, 20), 25);
  assert.equal(shareOfTotal(0, 0), 0);
  assert.equal(shareOfTotal(30, 20), 100);
});

test('formatTokens uses compact units', () => {
  assert.equal(formatTokens(999), '999');
  assert.equal(formatTokens(1_500), '1.5k');
  assert.equal(formatTokens(2_400_000), '2.4M');
});
