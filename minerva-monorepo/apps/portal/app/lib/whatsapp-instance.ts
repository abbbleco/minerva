import { createHash } from "node:crypto";

import { LEGACY_PAID_PLAN_IDS, PAID_PLAN_IDS } from "@minerva/billing";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Per-instance authentication for WhatsApp bot containers.
 *
 * Each container is provisioned with a random token; only its SHA-256 is stored on
 * `agency_agents.instance_token_hash`. The container presents the raw token, the portal
 * hashes and resolves the agency. A service-role key never reaches a tenant container,
 * and one leaked container token cannot address another agency.
 */

export const PAID_PLANS: string[] = [...PAID_PLAN_IDS, ...LEGACY_PAID_PLAN_IDS];

export function serviceClient(): SupabaseClient {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) {
    throw new Error("Supabase service env missing (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).");
  }
  return createClient(url, service, { auth: { persistSession: false } });
}

export function hashInstanceToken(token: string): string {
  return createHash("sha256").update(token, "utf8").digest("hex");
}

export interface WhatsAppInstance {
  agencyId: string;
  agentId: string;
  agentName: string;
  agentStatus: string;
  /** Null for a local install behind NAT: the portal must relay events instead. */
  dashboardUrl: string | null;
}

export type InstanceResult =
  | { ok: true; instance: WhatsAppInstance }
  | { ok: false; status: number; error: string };

export async function resolveWhatsAppInstance(request: Request): Promise<InstanceResult> {
  const header = request.headers.get("authorization") ?? "";
  const token = header.toLowerCase().startsWith("bearer ") ? header.slice(7).trim() : "";
  if (!token) {
    return { ok: false, status: 401, error: "unauthenticated" };
  }

  const supabase = serviceClient();
  const { data, error } = await supabase
    .from("agency_agents")
    .select("id, agency_id, name, status, dashboard_url")
    .eq("instance_token_hash", hashInstanceToken(token))
    .maybeSingle();

  if (error) {
    return { ok: false, status: 500, error: error.message };
  }
  if (!data) {
    return { ok: false, status: 401, error: "invalid_instance_token" };
  }

  return {
    ok: true,
    instance: {
      agencyId: String(data.agency_id),
      agentId: String(data.id),
      agentName: String(data.name ?? ""),
      agentStatus: String(data.status ?? ""),
      dashboardUrl: data.dashboard_url ? String(data.dashboard_url) : null
    }
  };
}

export function portalUrl(): string {
  const raw =
    process.env.PORTAL_PUBLIC_URL ??
    process.env.NEXT_PUBLIC_PORTAL_URL ??
    "https://portal.abbble.co.za";
  return raw.trim().replace(/\/+$/, "");
}

export interface WhatsAppEntitlement {
  paid: boolean;
  plan: string;
  billing_state: string;
  credits_balance_usd: number | null;
}

/**
 * "Paid" = an active paid subscription for the agency AND an active agent row.
 * Shared by every portal route that must not act for a lapsed account.
 */
export async function resolveEntitlement(
  agencyId: string,
  agentStatus: string
): Promise<WhatsAppEntitlement> {
  const supabase = serviceClient();
  const [{ data: agency }, { data: subscriptions }] = await Promise.all([
    supabase
      .from("agencies")
      .select("credits_balance_usd")
      .eq("id", agencyId)
      .maybeSingle(),
    supabase
      .from("agency_subscriptions")
      .select("plan, status, current_period_end")
      .eq("agency_id", agencyId)
      .order("updated_at", { ascending: false })
      .limit(5)
  ]);

  const now = Date.now();
  const rows = (subscriptions ?? []) as Array<{
    plan: string;
    status: string;
    current_period_end: string | null;
  }>;
  const active = rows.find(
    row =>
      row.status === "active" &&
      PAID_PLANS.includes(row.plan) &&
      (!row.current_period_end || Date.parse(row.current_period_end) > now)
  );
  const pastDue = rows.find(row => row.status === "past_due" && PAID_PLANS.includes(row.plan));
  const balance = (agency as { credits_balance_usd?: number | string } | null)
    ?.credits_balance_usd;

  return {
    paid: Boolean(active) && agentStatus === "active",
    plan: active?.plan ?? pastDue?.plan ?? "free",
    billing_state: active ? "active" : pastDue ? "past_due" : "free",
    credits_balance_usd: balance === undefined || balance === null ? null : Number(balance)
  };
}
