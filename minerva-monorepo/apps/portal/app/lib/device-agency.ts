/**
 * Pure agency selection for device approval. A user may belong to several agencies;
 * a device key must belong to exactly one, chosen explicitly — never inferred from
 * row order. Kept pure so the ambiguity rules are unit-testable without Supabase.
 */

export interface AgencyRef {
  slug: string | null;
  name: string;
}

export interface DeviceMembershipRow {
  agency_id: string;
  role: string;
  agencies: AgencyRef | AgencyRef[];
}

export interface AgencyChoice {
  id: string;
  slug: string | null;
  name: string;
}

export type DeviceAgencyResult =
  | { kind: 'single'; row: DeviceMembershipRow }
  | { kind: 'selection_required'; choices: AgencyChoice[] }
  | { kind: 'not_found' }
  | { kind: 'viewer_only' }
  | { kind: 'none' };

export function agencyRef(row: DeviceMembershipRow): AgencyRef | null {
  const value = row.agencies;
  return Array.isArray(value) ? (value[0] ?? null) : value;
}

/**
 * Viewers can never mint a device key. With one eligible membership the choice is
 * unambiguous; with several, an explicit slug is mandatory.
 */
export function chooseDeviceAgency(
  rows: readonly DeviceMembershipRow[],
  agencySlug: string,
): DeviceAgencyResult {
  const eligible = rows.filter((row) => row.role !== 'viewer');
  if (agencySlug) {
    const found = eligible.find((row) => agencyRef(row)?.slug === agencySlug);
    return found ? { kind: 'single', row: found } : { kind: 'not_found' };
  }
  if (eligible.length === 1) return { kind: 'single', row: eligible[0] as DeviceMembershipRow };
  if (eligible.length > 1) {
    return {
      kind: 'selection_required',
      choices: eligible.map((row) => ({
        id: row.agency_id,
        slug: agencyRef(row)?.slug ?? null,
        name: agencyRef(row)?.name ?? row.agency_id,
      })),
    };
  }
  if (rows.length === 0) return { kind: 'none' }; // new user: caller provisions a personal agency
  return { kind: 'viewer_only' };
}
