import { randomBytes } from "node:crypto";

import type { SupabaseClient } from "@supabase/supabase-js";

import { encryptInstanceToken } from "./whatsapp-crypto";
import { hashInstanceToken } from "./whatsapp-instance";

/**
 * Provisioning for a tenant container's WhatsApp credential.
 *
 * An instance token is the container's ONLY credential: it authenticates portal
 * forwarding and usage reports. The raw value is shown exactly once (to inject into the
 * container env); the portal keeps a SHA-256 for inbound auth and an AES-256-GCM
 * ciphertext for forwarding. Re-provisioning never silently invalidates a running
 * container — rotation must be explicit.
 */

export const INSTANCE_TOKEN_PREFIX = "wai_";

export type AgentStatus = "provisioning" | "active" | "suspended";

export interface ProvisionInput {
  agencyId: string;
  name?: string;
  dashboardUrl?: string | null;
  /** Mint a new token even when one exists. Invalidates the running container's. */
  rotate?: boolean;
  status?: AgentStatus;
}

export interface ProvisionResult {
  agentId: string;
  created: boolean;
  tokenIssued: boolean;
  /** Raw token, returned only when it was just minted. Never stored in plaintext. */
  token: string | null;
  dashboardUrl: string | null;
  status: string;
}

interface AgentRow {
  id: string;
  dashboard_url: string | null;
  status: string;
  instance_token_hash: string | null;
}

export function mintInstanceToken(): string {
  return INSTANCE_TOKEN_PREFIX + randomBytes(32).toString("base64url");
}

export async function provisionAgent(
  supabase: SupabaseClient,
  input: ProvisionInput
): Promise<ProvisionResult> {
  const name = (input.name ?? "Minerva Cloud").trim() || "Minerva Cloud";

  const { data: existingRow, error: readError } = await supabase
    .from("agency_agents")
    .select("id, dashboard_url, status, instance_token_hash")
    .eq("agency_id", input.agencyId)
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (readError) {
    throw new Error(`agent lookup failed: ${readError.message}`);
  }
  const existing = (existingRow ?? null) as AgentRow | null;

  const shouldRotate = Boolean(input.rotate) || !existing?.instance_token_hash;
  const token = shouldRotate ? mintInstanceToken() : null;
  const tokenHash = token ? hashInstanceToken(token) : null;
  const tokenCiphertext = token ? encryptInstanceToken(token) : null;
  const now = new Date().toISOString();

  if (!existing) {
    const { data, error } = await supabase
      .from("agency_agents")
      .insert({
        agency_id: input.agencyId,
        name,
        dashboard_url: input.dashboardUrl ?? null,
        status: input.status ?? "provisioning",
        instance_token_hash: tokenHash,
        instance_token_enc: tokenCiphertext,
        instance_token_created_at: now
      })
      .select("id, dashboard_url, status")
      .single();

    if (error) {
      throw new Error(`agent insert failed: ${error.message}`);
    }
    return {
      agentId: String(data.id),
      created: true,
      tokenIssued: Boolean(token),
      token,
      dashboardUrl: (data.dashboard_url as string | null) ?? null,
      status: String(data.status)
    };
  }

  const patch: Record<string, unknown> = { updated_at: now };
  if (input.dashboardUrl !== undefined) {
    patch.dashboard_url = input.dashboardUrl;
  }
  if (input.status) {
    patch.status = input.status;
  }
  if (input.name) {
    patch.name = name;
  }
  if (shouldRotate) {
    patch.instance_token_hash = tokenHash;
    patch.instance_token_enc = tokenCiphertext;
    patch.instance_token_created_at = now;
  }

  const { data, error } = await supabase
    .from("agency_agents")
    .update(patch)
    .eq("id", existing.id)
    .select("id, dashboard_url, status")
    .single();

  if (error) {
    throw new Error(`agent update failed: ${error.message}`);
  }

  return {
    agentId: String(data.id),
    created: false,
    tokenIssued: shouldRotate,
    token,
    dashboardUrl: (data.dashboard_url as string | null) ?? null,
    status: String(data.status)
  };
}

/** Env block to inject into the container. Only present when a token was just minted. */
export function instanceEnv(result: ProvisionResult): Record<string, string> {
  const portalUrl = (
    process.env.PORTAL_PUBLIC_URL ??
    process.env.NEXT_PUBLIC_PORTAL_URL ??
    "https://portal.abbble.co.za"
  ).replace(/\/+$/, "");

  const env: Record<string, string> = { WHATSAPP_PORTAL_URL: portalUrl };
  if (result.token) {
    env.WHATSAPP_INSTANCE_TOKEN = result.token;
  }
  // App id / config id are public client-side values; the container needs them for the
  // Facebook SDK. The app SECRET stays in the portal and is never included.
  if (process.env.META_APP_ID) {
    env.META_APP_ID = process.env.META_APP_ID;
  }
  if (process.env.META_CONFIG_ID) {
    env.META_CONFIG_ID = process.env.META_CONFIG_ID;
  }
  return env;
}
