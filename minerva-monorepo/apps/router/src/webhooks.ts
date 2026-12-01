/**
 * Outbound billing events for agencies (migration 022's webhook tables).
 *
 * The storage and retry log already existed but nothing emitted into it. This module
 * writes one delivery per event and attempts it immediately; failures are left in
 * `webhook_deliveries` with a backoff for `drainWebhooks()` to retry.
 *
 * Enqueueing is best-effort and never delays an inference response. Everything is
 * scoped to an agency: a webhook configured by agency A can never receive B's events.
 */

import { createHmac } from 'node:crypto';
import { createServerClient } from '@minerva/database';

export type SpendEvent = 'member.quota.warning' | 'member.quota.exceeded' | 'member.cap.unavailable';

export interface SpendEventInput {
  agencyId: string;
  memberUserId: string | null;
  event: SpendEvent;
  used: number;
  limit: number;
  reason?: string;
}

interface DeliveryRow {
  id: string;
  agency_id: string;
  event: string;
  entity_type: string;
  entity_id: string;
  payload: Record<string, unknown>;
  attempt: number;
  status: string;
}

function monthStartIso(now = new Date()): string {
  return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1)).toISOString();
}

function backoffSeconds(attempt: number): number {
  return Math.min(3600, 30 * 2 ** Math.max(0, attempt));
}

/** Sign the exact bytes that are POSTed, so the agency can verify them. */
export function signPayload(body: string, secret: string): string {
  return `sha256=${createHmac('sha256', secret).update(body).digest('hex')}`;
}

/**
 * Enqueue one event (deduped within the current month per agency/event/member) and try
 * to deliver it. Returns the delivery id, or null when there is no applicable hook,
 * the event is a duplicate, or the queue write failed.
 */
export async function emitSpendEvent(input: SpendEventInput): Promise<string | null> {
  if (!input.agencyId || !input.memberUserId) return null;
  try {
    const client = createServerClient();
    const { data: existing } = await client
      .from('webhook_deliveries')
      .select('id')
      .eq('agency_id', input.agencyId)
      .eq('event', input.event)
      .eq('entity_id', input.memberUserId)
      .gte('created_at', monthStartIso())
      .limit(1);
    if (existing && existing.length > 0) return null;

    const payload: Record<string, unknown> = {
      event: input.event,
      agency_id: input.agencyId,
      member_user_id: input.memberUserId,
      used: input.used,
      limit: input.limit,
      emitted_at: new Date().toISOString(),
    };
    if (input.reason) payload.reason = input.reason;

    const { data, error } = await client
      .from('webhook_deliveries')
      .insert({
        agency_id: input.agencyId,
        event: input.event,
        entity_type: 'agency_member',
        entity_id: input.memberUserId,
        payload,
        status: 'pending',
      })
      .select('id')
      .single();
    if (error || !data) return null;
    const id = String((data as { id: string }).id);
    await deliverOne(id, client);
    return id;
  } catch {
    return null;
  }
}

/** Attempt one delivery. Kept internal so the callable seam stays the enqueue function. */
async function deliverOne(
  id: string,
  client: ReturnType<typeof createServerClient>,
): Promise<void> {
  const { data: rowData, error: rowError } = await client
    .from('webhook_deliveries')
    .select('id, agency_id, event, entity_type, entity_id, payload, attempt, status')
    .eq('id', id)
    .maybeSingle();
  if (rowError || !rowData) return;
  const row = rowData as DeliveryRow;

  const { data: hooks } = await client
    .from('agency_webhooks')
    .select('url, signing_secret')
    .eq('agency_id', row.agency_id)
    .eq('event', row.event)
    .eq('status', 'active');
  if (!hooks || hooks.length === 0) {
    // No subscriber yet: keep the row eligible so a hook added later still receives it.
    await client
      .from('webhook_deliveries')
      .update({ next_retry_at: new Date(Date.now() + 60_000).toISOString() })
      .eq('id', id);
    return;
  }

  const body = JSON.stringify(row.payload);
  let delivered = false;
  let permanent = false;
  for (const hook of hooks as Array<{ url: string; signing_secret: string }>) {
    try {
      const res = await fetch(hook.url, {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          'x-minerva-event': row.event,
          'x-minerva-signature': signPayload(body, hook.signing_secret),
        },
        body,
        signal: AbortSignal.timeout(10_000),
      });
      if (res.ok) delivered = true;
      else if (res.status >= 400 && res.status < 500 && res.status !== 429) permanent = true;
    } catch {
      // Network failure: retryable.
    }
  }

  const attempt = row.attempt + 1;
  if (delivered) {
    await client
      .from('webhook_deliveries')
      .update({ status: 'delivered', attempt, delivered_at: new Date().toISOString() })
      .eq('id', id);
  } else {
    await client
      .from('webhook_deliveries')
      .update({
        status: permanent ? 'permanent_failure' : 'failed',
        attempt,
        next_retry_at: permanent
          ? null
          : new Date(Date.now() + backoffSeconds(attempt) * 1000).toISOString(),
      })
      .eq('id', id);
  }
}

/**
 * Retry due deliveries. Intended for a scheduled caller that authenticates with
 * `MINERVA_WEBHOOK_DRAIN_SECRET`; see `POST /v1/internal/webhooks/drain`.
 */
export async function drainWebhooks(limit = 50): Promise<{ processed: number }> {
  try {
    const client = createServerClient();
    const { data, error } = await client
      .from('webhook_deliveries')
      .select('id')
      .in('status', ['pending', 'failed'])
      .lte('next_retry_at', new Date().toISOString())
      .order('created_at', { ascending: true })
      .limit(limit);
    if (error || !data) return { processed: 0 };
    for (const row of data as Array<{ id: string }>) {
      await deliverOne(row.id, client);
    }
    return { processed: (data as unknown[]).length };
  } catch {
    return { processed: 0 };
  }
}
