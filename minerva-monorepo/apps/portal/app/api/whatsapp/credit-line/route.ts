import { NextRequest, NextResponse } from "next/server";

import {
  resolveEntitlement,
  resolveWhatsAppInstance
} from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

/**
 * Share the partner credit line with a customer's Messaging account.
 *
 * The system-user token and the credit-line id are the two most dangerous credentials in
 * this product (they can move money across tenants), so they exist only in the portal.
 * The container asks for one share and gets an outcome, never the token.
 */
export async function POST(request: NextRequest) {
  const resolved = await resolveWhatsAppInstance(request);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { instance } = resolved;

  const entitlement = await resolveEntitlement(instance.agencyId, instance.agentStatus);
  if (!entitlement.paid) {
    return NextResponse.json(
      { error: "subscription_required", plan: entitlement.plan },
      { status: 402 }
    );
  }

  const creditLineId = (process.env.WHATSAPP_CREDIT_LINE_ID ?? "").trim();
  const systemToken = (process.env.WHATSAPP_SYSTEM_TOKEN ?? "").trim();
  const currency = (process.env.WHATSAPP_CREDIT_CURRENCY ?? "USD").trim().toUpperCase();

  if (!creditLineId || !systemToken) {
    return NextResponse.json(
      {
        error: "credit_line_not_configured",
        missing: ["WHATSAPP_CREDIT_LINE_ID", "WHATSAPP_SYSTEM_TOKEN"]
      },
      { status: 503 }
    );
  }

  let body: { waba_id?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const wabaId = String(body.waba_id ?? "").trim();
  if (!wabaId) {
    return NextResponse.json({ error: "missing_waba_id" }, { status: 422 });
  }

  const version = (process.env.META_GRAPH_VERSION ?? "v27.0").trim();
  const url =
    `https://graph.facebook.com/${version}/${encodeURIComponent(creditLineId)}` +
    `/whatsapp_credit_sharing_and_attach?` +
    new URLSearchParams({ waba_currency: currency, waba_id: wabaId }).toString();

  try {
    const response = await fetch(url, {
      method: "POST",
      cache: "no-store",
      headers: { Authorization: `Bearer ${systemToken}` }
    });
    const payload = (await response.json()) as Record<string, unknown>;
    if (!response.ok) {
      return NextResponse.json(
        { error: "credit_share_failed", detail: payload.error ?? payload },
        { status: 400 }
      );
    }
    return NextResponse.json({
      ok: true,
      waba_id: wabaId,
      currency,
      allocation_config_id: payload.allocation_config_id ?? null
    });
  } catch (error) {
    return NextResponse.json(
      { error: "credit_share_unreachable", detail: String(error) },
      { status: 502 }
    );
  }
}
