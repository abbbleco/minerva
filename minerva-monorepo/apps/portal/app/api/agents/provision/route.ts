import { NextRequest, NextResponse } from "next/server";

import { instanceEnv, provisionAgent, type AgentStatus } from "@/app/lib/agent-provisioning";
import { getSupabaseServer } from "@/app/lib/supabase-server";
import { serviceClient } from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

const STATUSES: AgentStatus[] = ["provisioning", "active", "suspended"];

type PortalClient = Awaited<ReturnType<typeof getSupabaseServer>>;

async function requireOwner(
  supabase: PortalClient,
  userId: string,
  agencyId: string
): Promise<NextResponse | null> {
  const { data: membership } = await supabase
    .from("agency_memberships")
    .select("role, status")
    .eq("agency_id", agencyId)
    .eq("user_id", userId)
    .eq("status", "active")
    .maybeSingle();

  if (!membership) {
    return NextResponse.json({ error: "agency_not_found" }, { status: 404 });
  }
  if ((membership as { role: string }).role !== "owner") {
    // Minting an instance token is infrastructure access, not day-to-day editing.
    return NextResponse.json({ error: "owner_required" }, { status: 403 });
  }
  return null;
}

/**
 * Provisioning state for one agency (no token is minted by a read).
 */
export async function GET(request: NextRequest) {
  const supabase = await getSupabaseServer();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }

  const agencyId = (request.nextUrl.searchParams.get("agency_id") ?? "").trim();
  if (!agencyId) {
    return NextResponse.json({ error: "missing_agency_id" }, { status: 422 });
  }

  const denied = await requireOwner(supabase, user.id, agencyId);
  if (denied) {
    return denied;
  }

  const { data, error } = await serviceClient()
    .from("agency_agents")
    .select("id, name, status, dashboard_url, instance_token_hash, instance_token_created_at")
    .eq("agency_id", agencyId)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ agent: null });
  }

  const row = data as {
    id: string;
    name: string;
    status: string;
    dashboard_url: string | null;
    instance_token_hash: string | null;
    instance_token_created_at: string | null;
  };

  return NextResponse.json({
    agent: {
      id: row.id,
      name: row.name,
      status: row.status,
      dashboard_url: row.dashboard_url,
      has_instance_token: Boolean(row.instance_token_hash),
      instance_token_created_at: row.instance_token_created_at
    }
  });
}

/**
 * Create the agent row and mint its instance token.
 *
 * The raw token is returned exactly once — it cannot be read back afterwards. Calling
 * this again without `rotate: true` keeps the existing token so a running container is
 * never silently cut off.
 */
export async function POST(request: NextRequest) {
  const supabase = await getSupabaseServer();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "unauthenticated" }, { status: 401 });
  }

  let body: {
    agency_id?: string;
    name?: string;
    dashboard_url?: string;
    rotate?: boolean;
    status?: string;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const agencyId = String(body.agency_id ?? "").trim();
  if (!agencyId) {
    return NextResponse.json({ error: "missing_agency_id" }, { status: 422 });
  }

  const denied = await requireOwner(supabase, user.id, agencyId);
  if (denied) {
    return denied;
  }

  const dashboardUrl =
    body.dashboard_url === undefined
      ? undefined
      : String(body.dashboard_url).trim().replace(/\/+$/, "");

  if (dashboardUrl && !/^https:\/\//i.test(dashboardUrl)) {
    // The portal forwards customer messages here; plaintext would leak them.
    return NextResponse.json({ error: "dashboard_url_must_be_https" }, { status: 422 });
  }

  const status = body.status as AgentStatus | undefined;
  if (status && !STATUSES.includes(status)) {
    return NextResponse.json({ error: "invalid_status" }, { status: 422 });
  }

  try {
    const result = await provisionAgent(serviceClient(), {
      agencyId,
      name: body.name,
      dashboardUrl,
      rotate: Boolean(body.rotate),
      status
    });

    return NextResponse.json({
      agent_id: result.agentId,
      created: result.created,
      token_issued: result.tokenIssued,
      instance_token: result.token,
      dashboard_url: result.dashboardUrl,
      status: result.status,
      env: result.token ? instanceEnv(result) : null,
      warnings: result.dashboardUrl
        ? []
        : [
            "No dashboard_url set — the portal cannot forward WhatsApp webhooks to this container until one is."
          ],
      note: result.token
        ? "Copy WHATSAPP_INSTANCE_TOKEN into the container now. It is stored hashed and cannot be shown again."
        : "Existing token kept. Send rotate:true to mint a new one (this disconnects the running container until it is updated)."
    });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}
