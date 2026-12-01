import assert from 'node:assert/strict';
import { test } from 'node:test';

import { signPayload } from '../src/webhooks.js';

test('webhook signatures are HMAC-SHA256 over the exact body', () => {
  const body = '{"event":"member.quota.warning"}';
  const first = signPayload(body, 'whsec_test');
  assert.match(first, /^sha256=[0-9a-f]{64}$/);
  assert.equal(first, signPayload(body, 'whsec_test'));
  assert.notEqual(first, signPayload(`${body} `, 'whsec_test'));
  assert.notEqual(first, signPayload(body, 'other_secret'));
});

test('the drain endpoint is closed without a configured secret', async () => {
  process.env.MINERVA_ROUTER_STUB = '1';
  delete process.env.MINERVA_WEBHOOK_DRAIN_SECRET;
  const { app } = await import('../src/app.js');
  const res = await app.request('http://router.local/v1/internal/webhooks/drain', { method: 'POST' });
  assert.equal(res.status, 503);
});

test('the drain endpoint rejects a wrong secret and accepts the right one', async () => {
  process.env.MINERVA_ROUTER_STUB = '1';
  process.env.MINERVA_WEBHOOK_DRAIN_SECRET = 'drain-secret';
  const { app } = await import('../src/app.js');
  const url = 'http://router.local/v1/internal/webhooks/drain';
  const bad = await app.request(url, { method: 'POST', headers: { 'x-webhook-secret': 'wrong' } });
  assert.equal(bad.status, 401);
  const good = await app.request(url, { method: 'POST', headers: { 'x-webhook-secret': 'drain-secret' } });
  assert.equal(good.status, 200);
});
