import assert from 'node:assert/strict';
import { test } from 'node:test';

import { checkKeyAssignment } from '../app/lib/key-attribution.js';

test('owner and manager may provision a key for any active non-viewer member', () => {
  for (const role of ['owner', 'manager']) {
    assert.deepEqual(
      checkKeyAssignment({ callerRole: role, callerUserId: 'a', targetUserId: 'b', targetRole: 'operator' }),
      { ok: true },
    );
  }
});

test('operators may only assign to themselves', () => {
  assert.deepEqual(
    checkKeyAssignment({ callerRole: 'operator', callerUserId: 'a', targetUserId: 'a', targetRole: 'operator' }),
    { ok: true },
  );
  const denied = checkKeyAssignment({
    callerRole: 'operator', callerUserId: 'a', targetUserId: 'b', targetRole: 'operator',
  });
  assert.equal(denied.ok, false);
  if (!denied.ok) assert.equal(denied.status, 403);
});

test('viewers, missing members and viewer assignees are refused', () => {
  assert.equal(
    checkKeyAssignment({ callerRole: 'viewer', callerUserId: 'a', targetUserId: 'a', targetRole: 'operator' }).ok,
    false,
  );
  assert.equal(
    checkKeyAssignment({ callerRole: 'owner', callerUserId: 'a', targetUserId: null, targetRole: null }).ok,
    false,
  );
  assert.equal(
    checkKeyAssignment({ callerRole: 'owner', callerUserId: 'a', targetUserId: 'b', targetRole: 'viewer' }).ok,
    false,
  );
});
