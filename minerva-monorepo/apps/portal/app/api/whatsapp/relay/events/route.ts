import { NextRequest, NextResponse } from "next/server";

import { resolveWhatsAppInstance, serviceClient } from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

const MAX_BATCH = 20;
const MAX_ATTEMPTS = 10;

interface EventRow {
  id: number;
  phone_number_id: string;
  entry_id: string;
  payload: unknown;
  attempts: number;
}

/**
 * Relay queue for tenants without a public callback URL.
 *
 * GET claims a batch (incrementing `attempts`, so a poison event dead-letters instead of
 * looping) and POST acks the ids that were handled. Claim-then-ack is at-least-once: a
 * crash between the two re-delivers the batch, and the container's wamid dedupe makes
 * that harmless.
 */
export async function GET(request: NextRequest) {
  const resolved = await resolveWhatsAppInstance(request);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { instance } = resolved;

  const limitParam = Number(request.nextUrl.searchParams.get("limit") ?? MAX_BATCH);
  const limit = Number.isFinite(limitParam)
    ? Math.min(Math.max(Math.trunc(limitParam), 1), MAX_BATCH)
    : MAX_BATCH;

  const supabase = serviceClient();
  const { data, error } = await supabase
    .from("whatsapp_events")
    .select("id, phone_number_id, entry_id, payload, attempts")
    .eq("agency_id", instance.agencyId)
    .is("delivered_at", null)
    .lt("attempts", MAX_ATTEMPTS)
    .order("id", { ascending: true })
    .limit(limit);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const rows = (data ?? []) as EventRow[];
  if (!rows.length) {
    return NextResponse.json({ events: [] });
  }

  // Bump attempts before handing the batch out. One instance per agency, so this
  // read-modify-write cannot race with another poller.
  await Promise.all(
    rows.map(row =>
      supabase
        .from("whatsapp_events")
        .update({ attempts: row.attempts + 1 })
        .eq("id", row.id)
        .eq("agency_id", instance.agencyId)
    )
  );

  return NextResponse.json({
    events: rows.map(row => ({
      id: row.id,
      phone_number_id: row.phone_number_id,
      entry_id: row.entry_id,
      payload: row.payload
    }))
  });
}

export async function POST(request: NextRequest) {
  const resolved = await resolveWhatsAppInstance(request);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { instance } = resolved;

  let body: { ids?: number[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const ids = Array.isArray(body.ids)
    ? body.ids.map(Number).filter(id => Number.isInteger(id) && id > 0)
    : [];
  if (!ids.length) {
    return NextResponse.json({ error: "missing_ids" }, { status: 422 });
  }

  const { error } = await serviceClient()
    .from("whatsapp_events")
    .update({ delivered_at: new Date().toISOString() })
    .in("id", ids)
    .eq("agency_id", instance.agencyId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, acked: ids.length });
}
