import assert from 'node:assert/strict';
import { test } from 'node:test';

import { keyMembershipAllowed } from '../src/tenant.js';

test('an active non-viewer membership owns a working key', () => {
  for (const role of ['owner', 'manager', 'operator']) {
    assert.equal(keyMembershipAllowed({ role, status: 'active' }), true);
  }
});

test('suspended, invited, removed and viewer memberships cannot own a key', () => {
  for (const status of ['suspended', 'invited', 'paused']) {
    assert.equal(keyMembershipAllowed({ role: 'owner', status }), false);
  }
  assert.equal(keyMembershipAllowed({ role: 'viewer', status: 'active' }), false);
  assert.equal(keyMembershipAllowed(null), false);
});
