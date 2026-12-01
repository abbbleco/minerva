import { NextRequest, NextResponse } from "next/server";

import {
  portalUrl,
  resolveEntitlement,
  resolveWhatsAppInstance
} from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

/**
 * Entitlement for one WhatsApp bot container.
 *
 * "Paid" means the agency holds an active paid subscription AND its agent row is active.
 * The container calls this before creating a bot and (cached) before answering a customer,
 * so a lapsed subscription stops the bot rather than quietly billing ABBBLE for messages.
 */
export async function GET(request: NextRequest) {
  const resolved = await resolveWhatsAppInstance(request);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { instance } = resolved;
  const entitlement = await resolveEntitlement(instance.agencyId, instance.agentStatus);

  return NextResponse.json({
    agency_id: instance.agencyId,
    agent_id: instance.agentId,
    agent_status: instance.agentStatus,
    ...entitlement,
    whatsapp_enabled: entitlement.paid,
    // How the portal delivers Meta events: directly over HTTP when the agent has a
    // public URL, otherwise through the relay queue. The container uses this to decide
    // whether to run a poller at all.
    transport: instance.dashboardUrl ? "direct" : "relay",
    // The credit line lives in the portal; the container reads its readiness here so it
    // never needs WHATSAPP_CREDIT_LINE_ID / WHATSAPP_SYSTEM_TOKEN.
    credit_line_configured: Boolean(
      (process.env.WHATSAPP_CREDIT_LINE_ID ?? "").trim() &&
        (process.env.WHATSAPP_SYSTEM_TOKEN ?? "").trim()
    ),
    upgrade_url: `${portalUrl()}/plans`,
    checked_at: new Date().toISOString()
  });
}
