import { createHmac, timingSafeEqual } from "node:crypto";

import { NextRequest, NextResponse } from "next/server";

import { decryptInstanceToken } from "@/app/lib/whatsapp-crypto";
import { serviceClient } from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

const ACCOUNT_FIELDS = new Set([
  "account_update",
  "phone_number_name_update",
  "message_template_status_update"
]);

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function verifySignature(raw: string, header: string, secret: string): boolean {
  if (!secret || !header.startsWith("sha256=")) {
    return false;
  }
  const expected = "sha256=" + createHmac("sha256", secret).update(raw, "utf8").digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(header);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Meta's callback verification. The verify token lives only in the portal. */
export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const mode = params.get("hub.mode");
  const token = params.get("hub.verify_token") ?? "";
  const challenge = params.get("hub.challenge") ?? "";
  const expected = (process.env.WHATSAPP_VERIFY_TOKEN ?? "").trim();

  if (mode !== "subscribe" || !expected || token !== expected) {
    return new NextResponse("forbidden", { status: 403 });
  }
  return new NextResponse(challenge, {
    status: 200,
    headers: { "content-type": "text/plain" }
  });
}

interface RoutedChange {
  entryId: string;
  field: string;
  change: unknown;
  phone: string;
  waba: string;
}

/**
 * One callback URL for every tenant.
 *
 * Meta signs with the partner app secret, which no container holds. The portal verifies
 * here, resolves the owning container from `whatsapp_numbers`, and forwards only that
 * tenant's slice with the container's own instance token as the credential.
 */
export async function POST(request: NextRequest) {
  const appSecret = (process.env.META_APP_SECRET ?? "").trim();
  if (!appSecret) {
    return NextResponse.json(
      { error: "partner_credentials_missing", missing: ["META_APP_SECRET"] },
      { status: 503 }
    );
  }

  const raw = await request.text();
  if (!verifySignature(raw, request.headers.get("x-hub-signature-256") ?? "", appSecret)) {
    return NextResponse.json({ error: "invalid_signature" }, { status: 403 });
  }

  let payload: Record<string, unknown>;
  try {
    payload = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }
  if (payload.object !== "whatsapp_business_account") {
    return NextResponse.json({ ok: true, forwarded: 0, ignored: "not_a_waba_event" });
  }

  const routed: RoutedChange[] = [];
  const entries = Array.isArray(payload.entry) ? payload.entry : [];
  for (const entryRaw of entries) {
    const entry = asRecord(entryRaw);
    if (!entry) {
      continue;
    }
    const entryId = String(entry.id ?? "");
    const changes = Array.isArray(entry.changes) ? entry.changes : [];
    for (const changeRaw of changes) {
      const change = asRecord(changeRaw);
      if (!change) {
        continue;
      }
      const field = String(change.field ?? "");
      const value = asRecord(change.value);
      if (!field || !value) {
        continue;
      }
      const phone =
        field === "messages"
          ? String(asRecord(value.metadata)?.phone_number_id ?? "")
          : "";
      const waba = ACCOUNT_FIELDS.has(field) ? entryId : "";
      if (phone || waba) {
        routed.push({ entryId, field, change, phone, waba });
      }
    }
  }

  if (!routed.length) {
    return NextResponse.json({ ok: true, forwarded: 0, ignored: "no_routable_changes" });
  }

  const supabase = serviceClient();
  const phoneIds = [...new Set(routed.map(item => item.phone).filter(Boolean))];
  const wabaIds = [...new Set(routed.map(item => item.waba).filter(Boolean))];

  const [byPhone, byWaba] = await Promise.all([
    phoneIds.length
      ? supabase
          .from("whatsapp_numbers")
          .select("phone_number_id, waba_id, agent_id")
          .in("phone_number_id", phoneIds)
      : Promise.resolve({ data: [] as Array<Record<string, unknown>>, error: null }),
    wabaIds.length
      ? supabase
          .from("whatsapp_numbers")
          .select("phone_number_id, waba_id, agent_id")
          .in("waba_id", wabaIds)
      : Promise.resolve({ data: [] as Array<Record<string, unknown>>, error: null })
  ]);

  if (byPhone.error || byWaba.error) {
    return NextResponse.json(
      { error: (byPhone.error ?? byWaba.error)?.message ?? "routing_lookup_failed" },
      { status: 500 }
    );
  }

  const agentByPhone = new Map<string, string>();
  const agentByWaba = new Map<string, string>();
  for (const row of [...(byPhone.data ?? []), ...(byWaba.data ?? [])]) {
    const agentId = String(row.agent_id ?? "");
    if (!agentId) {
      continue;
    }
    if (row.phone_number_id) {
      agentByPhone.set(String(row.phone_number_id), agentId);
    }
    if (row.waba_id) {
      agentByWaba.set(String(row.waba_id), agentId);
    }
  }

  // agentId -> entryId -> { id, changes, phone }
  const groups = new Map<
    string,
    Map<string, { id: string; changes: unknown[]; phone: string }>
  >();
  for (const item of routed) {
    const agentId =
      (item.phone && agentByPhone.get(item.phone)) ||
      (item.waba && agentByWaba.get(item.waba)) ||
      "";
    if (!agentId) {
      continue;
    }
    const entriesForAgent = groups.get(agentId) ?? new Map();
    const entry = entriesForAgent.get(item.entryId) ?? {
      id: item.entryId,
      changes: [],
      phone: item.phone
    };
    if (!entry.phone && item.phone) {
      entry.phone = item.phone;
    }
    entry.changes.push(item.change);
    entriesForAgent.set(item.entryId, entry);
    groups.set(agentId, entriesForAgent);
  }

  if (!groups.size) {
    return NextResponse.json({ ok: true, forwarded: 0, ignored: "unknown_number" });
  }

  const { data: agents, error: agentError } = await supabase
    .from("agency_agents")
    .select("id, agency_id, dashboard_url, instance_token_enc, status")
    .in("id", [...groups.keys()]);
  if (agentError) {
    return NextResponse.json({ error: agentError.message }, { status: 500 });
  }
  const agentById = new Map((agents ?? []).map(row => [String(row.id), row]));

  let forwarded = 0;
  let queued = 0;
  let failed = 0;
  for (const [agentId, entryMap] of groups) {
    const agent = agentById.get(agentId);
    const dashboardUrl = String(agent?.dashboard_url ?? "").replace(/\/+$/, "");
    const ciphertext = String(agent?.instance_token_enc ?? "");

    if (!dashboardUrl) {
      // Local/relay tenant: no public callback, so park the events for its poller.
      // One row per entry keeps per-entry ordering; the container dedupes on wamid.
      const agencyId = String(agent?.agency_id ?? "");
      const rows = agencyId
        ? [...entryMap.values()].map(entry => ({
            agency_id: agencyId,
            phone_number_id: entry.phone,
            entry_id: entry.id,
            payload: {
              object: payload.object,
              entry: [{ id: entry.id, changes: entry.changes }]
            }
          }))
        : [];

      if (!rows.length) {
        failed += 1;
        continue;
      }

      const { error: queueError } = await supabase.from("whatsapp_events").insert(rows);
      if (queueError) {
        failed += 1;
        continue;
      }
      queued += rows.length;
      continue;
    }

    if (!ciphertext) {
      failed += 1;
      continue;
    }

    let token: string;
    try {
      token = decryptInstanceToken(ciphertext);
    } catch {
      failed += 1;
      continue;
    }

    const body = JSON.stringify({
      object: payload.object,
      entry: [...entryMap.values()].map(entry => ({
        id: entry.id,
        changes: entry.changes
      }))
    });

    try {
      const response = await fetch(`${dashboardUrl}/api/plugins/whatsapp_bots/webhook`, {
        method: "POST",
        cache: "no-store",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          "X-WhatsApp-Forwarded": "portal"
        },
        body
      });
      if (response.ok) {
        forwarded += 1;
      } else {
        failed += 1;
      }
    } catch {
      failed += 1;
    }
  }

  // A non-2xx makes Meta retry; the container dedupes on wamid, so a partial retry is safe.
  if (failed) {
    return NextResponse.json({ ok: false, forwarded, queued, failed }, { status: 502 });
  }
  return NextResponse.json({ ok: true, forwarded, queued });
}
