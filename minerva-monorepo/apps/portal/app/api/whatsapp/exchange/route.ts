import { NextRequest, NextResponse } from "next/server";

import {
  resolveEntitlement,
  resolveWhatsAppInstance
} from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

const REQUIRED_SCOPES = ["whatsapp_business_management", "whatsapp_business_messaging"];

function graphVersion(): string {
  return (process.env.META_GRAPH_VERSION ?? "v27.0").trim();
}

function partnerCredentials(): { appId: string; appSecret: string } | null {
  const appId = (process.env.META_APP_ID ?? "").trim();
  const appSecret = (process.env.META_APP_SECRET ?? "").trim();
  return appId && appSecret ? { appId, appSecret } : null;
}

interface DebugData {
  app_id?: string | number;
  is_valid?: boolean;
  scopes?: string[];
  expires_at?: number;
  granular_scopes?: Array<{ scope?: string; target_ids?: Array<string | number> }>;
}

/**
 * Exchange an Embedded Signup code for a business token — server-side, with the partner
 * app secret that never leaves the portal.
 *
 * The response also carries the token diagnostics (validity, app id, scopes, WABA ids) so
 * the container never needs the app secret to verify what Meta issued.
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

  const credentials = partnerCredentials();
  if (!credentials) {
    return NextResponse.json(
      { error: "partner_credentials_missing", missing: ["META_APP_ID", "META_APP_SECRET"] },
      { status: 503 }
    );
  }

  let body: { code?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  const code = String(body.code ?? "").trim();
  if (!code) {
    return NextResponse.json({ error: "missing_code" }, { status: 422 });
  }

  const version = graphVersion();
  const tokenUrl =
    `https://graph.facebook.com/${version}/oauth/access_token?` +
    new URLSearchParams({
      client_id: credentials.appId,
      client_secret: credentials.appSecret,
      code
    }).toString();

  let tokenJson: Record<string, unknown>;
  try {
    const response = await fetch(tokenUrl, { cache: "no-store" });
    tokenJson = (await response.json()) as Record<string, unknown>;
    if (!response.ok || !tokenJson.access_token) {
      return NextResponse.json(
        { error: "exchange_failed", detail: tokenJson.error ?? null },
        { status: 400 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { error: "exchange_unreachable", detail: String(error) },
      { status: 502 }
    );
  }

  const token = String(tokenJson.access_token);
  let debug: DebugData = {};
  try {
    const debugUrl =
      `https://graph.facebook.com/${version}/debug_token?` +
      new URLSearchParams({ input_token: token }).toString();
    const response = await fetch(debugUrl, {
      cache: "no-store",
      headers: {
        Authorization: `Bearer ${credentials.appId}|${credentials.appSecret}`
      }
    });
    const payload = (await response.json()) as { data?: DebugData };
    debug = payload.data ?? {};
  } catch {
    // Diagnostics are best-effort; the token itself already succeeded.
    debug = {};
  }

  const problems: string[] = [];
  if (Object.keys(debug).length) {
    if (!debug.is_valid) {
      problems.push("Meta reports the business token as invalid.");
    }
    if (debug.app_id && String(debug.app_id) !== credentials.appId) {
      problems.push(
        `The token was issued to app ${debug.app_id}, not to this portal's META_APP_ID.`
      );
    }
    if (Array.isArray(debug.scopes) && debug.scopes.length) {
      const missing = REQUIRED_SCOPES.filter(scope => !debug.scopes?.includes(scope));
      if (missing.length) {
        problems.push(`The token is missing required permissions: ${missing.join(", ")}.`);
      }
    }
  }

  const wabaIds: string[] = [];
  for (const scope of debug.granular_scopes ?? []) {
    if (!scope?.scope || !REQUIRED_SCOPES.includes(scope.scope)) {
      continue;
    }
    for (const target of scope.target_ids ?? []) {
      const value = String(target);
      if (value && !wabaIds.includes(value)) {
        wabaIds.push(value);
      }
    }
  }

  return NextResponse.json({
    access_token: token,
    token_type: String(tokenJson.token_type ?? "bearer"),
    expires_in: Number(tokenJson.expires_in) || 0,
    expires_at: Number(debug.expires_at) || 0,
    problems,
    waba_ids: wabaIds
  });
}
