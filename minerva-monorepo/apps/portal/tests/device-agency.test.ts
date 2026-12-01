import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  chooseDeviceAgency,
  type DeviceMembershipRow,
} from '../app/lib/device-agency.js';

function row(agencyId: string, slug: string, role = 'owner'): DeviceMembershipRow {
  return { agency_id: agencyId, role, agencies: { slug, name: `Agency ${slug}` } };
}

test('one eligible membership binds without a slug', () => {
  const choice = chooseDeviceAgency([row('a', 'acme')], '');
  assert.equal(choice.kind, 'single');
  if (choice.kind === 'single') assert.equal(choice.row.agency_id, 'a');
});

test('several eligible memberships require an explicit slug', () => {
  const rows = [row('a', 'acme'), row('b', 'beta')];
  const ambiguous = chooseDeviceAgency(rows, '');
  assert.equal(ambiguous.kind, 'selection_required');
  if (ambiguous.kind === 'selection_required') {
    assert.deepEqual(ambiguous.choices.map((c) => c.slug), ['acme', 'beta']);
  }
  const chosen = chooseDeviceAgency(rows, 'beta');
  assert.equal(chosen.kind, 'single');
  if (chosen.kind === 'single') assert.equal(chosen.row.agency_id, 'b');
  assert.equal(chooseDeviceAgency(rows, 'unknown').kind, 'not_found');
});

test('viewers cannot mint keys; no membership means a new user', () => {
  assert.equal(chooseDeviceAgency([row('a', 'acme', 'viewer')], '').kind, 'viewer_only');
  assert.equal(chooseDeviceAgency([], '').kind, 'none');
});
