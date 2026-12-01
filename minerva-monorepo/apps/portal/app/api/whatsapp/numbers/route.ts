import { NextRequest, NextResponse } from "next/server";

import { resolveWhatsAppInstance, serviceClient } from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

/**
 * phone_number_id -> container routing table.
 *
 * Meta posts one webhook for every business number to the partner app; the portal needs to
 * know which container serves a number before it can forward a verified event. Containers
 * write this on bot creation and clear it on deletion.
 */
export async function POST(request: NextRequest) {
  const resolved = await resolveWhatsAppInstance(request);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { instance } = resolved;

  let body: { phone_number_id?: string; bot_id?: string; waba_id?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const phoneNumberId = String(body.phone_number_id ?? "").trim();
  if (!phoneNumberId) {
    return NextResponse.json({ error: "missing_phone_number_id" }, { status: 422 });
  }

  const supabase = serviceClient();
  const { error } = await supabase.from("whatsapp_numbers").upsert(
    {
      phone_number_id: phoneNumberId,
      agency_id: instance.agencyId,
      agent_id: instance.agentId,
      bot_id: String(body.bot_id ?? ""),
      waba_id: String(body.waba_id ?? ""),
      updated_at: new Date().toISOString()
    },
    { onConflict: "phone_number_id" }
  );

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, phone_number_id: phoneNumberId });
}

export async function DELETE(request: NextRequest) {
  const resolved = await resolveWhatsAppInstance(request);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { instance } = resolved;

  const phoneNumberId = String(
    request.nextUrl.searchParams.get("phone_number_id") ?? ""
  ).trim();
  if (!phoneNumberId) {
    return NextResponse.json({ error: "missing_phone_number_id" }, { status: 422 });
  }

  const supabase = serviceClient();
  const { error } = await supabase
    .from("whatsapp_numbers")
    .delete()
    .eq("phone_number_id", phoneNumberId)
    .eq("agency_id", instance.agencyId);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ ok: true, phone_number_id: phoneNumberId });
}
