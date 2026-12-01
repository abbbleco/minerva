import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { generateApiKey } from "@minerva/billing";
import { getSupabaseServer } from "@/app/lib/supabase-server";
import { requireAgencyMember } from "@/app/lib/members-server";
import { checkKeyAssignment } from "@/app/lib/key-attribution";

export const dynamic = "force-dynamic";

function serviceClient() {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) throw new Error("Supabase service env missing (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY).");
  return createClient(url, service, { auth: { persistSession: false } });
}

/**
 * Mint a server (desktop) key for the caller's agency. Mirrors
 * apps/web POST /api/v1/agency/[slug]/keys with purpose locked to `server`:
 * Minerva calls the router directly with a Bearer token.
 */
export async function POST(request: NextRequest) {
  let body: { name?: unknown; agencySlug?: unknown; memberUserId?: unknown };
  try {
    body = (await request.json()) as { name?: unknown; agencySlug?: unknown; memberUserId?: unknown };
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  const name = typeof body.name === "string" && body.name.trim() ? body.name.trim().slice(0, 80) : "hermes-desktop";
  const slug = typeof body.agencySlug === "string" && body.agencySlug.trim() ? body.agencySlug.trim() : undefined;
  const requestedMember =
    typeof body.memberUserId === "string" && body.memberUserId.trim() ? body.memberUserId.trim() : "";

  try {
    const supabase = await getSupabaseServer();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

    const { data: memberships, error: mErr } = await supabase
      .from("agency_memberships")
      .select("agency_id, role, status, agencies!inner(id, slug)")
      .eq("user_id", user.id)
      .eq("status", "active");
    if (mErr) return NextResponse.json({ error: mErr.message }, { status: 500 });
    const rows = (memberships ?? []) as unknown as Array<{
      agency_id: string;
      role: string;
      agencies: { slug: string } | Array<{ slug: string }>;
    }>;
    const slugOf = (m: (typeof rows)[number]): string => {
      const a = m.agencies;
      return Array.isArray(a) ? (a[0]?.slug ?? "") : (a?.slug ?? "");
    };
    const membership = slug ? rows.find((m) => slugOf(m) === slug) : rows[0];
    if (!membership) return NextResponse.json({ error: "no active agency membership" }, { status: 403 });
    if (membership.role === "viewer") return NextResponse.json({ error: "editor role required" }, { status: 403 });

    const admin = serviceClient();
    const attributedUserId = requestedMember || user.id;
    const { data: target, error: targetError } = await admin
      .from("agency_memberships")
      .select("role, status")
      .eq("agency_id", membership.agency_id)
      .eq("user_id", attributedUserId)
      .eq("status", "active")
      .maybeSingle();
    if (targetError) return NextResponse.json({ error: targetError.message }, { status: 500 });
    const assignment = checkKeyAssignment({
      callerRole: membership.role,
      callerUserId: user.id,
      targetUserId: attributedUserId,
      targetRole: (target as { role: string } | null)?.role ?? null,
    });
    if (!assignment.ok) {
      return NextResponse.json({ error: assignment.error }, { status: assignment.status });
    }

    const gen = generateApiKey("server");
    const { data, error } = await admin
      .from("agency_api_keys")
      .insert({
        agency_id: membership.agency_id,
        name,
        purpose: "server",
        key_prefix: gen.prefix,
        key_last4: gen.last4,
        key_hash: gen.hash,
        created_by: user.id,
        attributed_user_id: attributedUserId,
      })
      .select("id, agency_id, name, purpose, key_prefix, key_last4, status, attributed_user_id, created_at")
      .single();
    if (error || !data) return NextResponse.json({ error: error?.message ?? "key create failed" }, { status: 500 });

    return NextResponse.json({ key: data, api_key: gen.token }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const status = message.includes("service env") ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

/** Agency-scoped key inventory. Never returns the secret itself — only prefix/last4. */
export async function GET() {
  const auth = await requireAgencyMember();
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    const admin = serviceClient();
    const { data, error } = await admin
      .from("agency_api_keys")
      .select("id, name, purpose, key_prefix, key_last4, status, created_by, attributed_user_id, created_at, last_used_at, expires_at, revoked_at")
      .eq("agency_id", auth.ctx.agency.id)
      .order("created_at", { ascending: false });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ keys: data ?? [] });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const status = message.includes("service env") ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}

/**
 * Revoke a machine key, or reassign which member it bills to. Both operations are
 * scoped to the caller's agency; viewers can do neither. Reassignment affects future
 * debits only — already-recorded ledger rows keep their original attribution.
 */
export async function PATCH(request: NextRequest) {
  const auth = await requireAgencyMember();
  if (!auth.ok) return NextResponse.json({ error: auth.error }, { status: auth.status });
  if (auth.ctx.membership.role === "viewer") {
    return NextResponse.json({ error: "editor role required" }, { status: 403 });
  }

  let body: { id?: unknown; status?: unknown; attributedUserId?: unknown };
  try {
    body = (await request.json()) as { id?: unknown; status?: unknown; attributedUserId?: unknown };
  } catch {
    return NextResponse.json({ error: "invalid JSON body" }, { status: 400 });
  }
  const id = typeof body.id === "string" ? body.id.trim() : "";
  if (!id) return NextResponse.json({ error: "key id required" }, { status: 400 });
  const revoke = body.status === "revoked";
  const reassigned =
    typeof body.attributedUserId === "string" && body.attributedUserId.trim()
      ? body.attributedUserId.trim()
      : "";
  if (!revoke && !reassigned) {
    return NextResponse.json(
      { error: "supply status=revoked or attributedUserId" },
      { status: 400 }
    );
  }

  try {
    const admin = serviceClient();

    if (reassigned) {
      const { data: target, error: targetError } = await admin
        .from("agency_memberships")
        .select("role, status")
        .eq("agency_id", auth.ctx.agency.id)
        .eq("user_id", reassigned)
        .eq("status", "active")
        .maybeSingle();
      if (targetError) return NextResponse.json({ error: targetError.message }, { status: 500 });
      const assignment = checkKeyAssignment({
        callerRole: auth.ctx.membership.role,
        callerUserId: auth.ctx.userId,
        targetUserId: reassigned,
        targetRole: (target as { role: string } | null)?.role ?? null,
      });
      if (!assignment.ok) {
        return NextResponse.json({ error: assignment.error }, { status: assignment.status });
      }
      const { data, error } = await admin
        .from("agency_api_keys")
        .update({ attributed_user_id: reassigned })
        .eq("id", id)
        .eq("agency_id", auth.ctx.agency.id)
        .select("id, attributed_user_id")
        .maybeSingle();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      if (!data) return NextResponse.json({ error: "key not found" }, { status: 404 });
      return NextResponse.json({ ok: true, key: data });
    }

    const { data, error } = await admin
      .from("agency_api_keys")
      .update({
        status: "revoked",
        revoked_at: new Date().toISOString(),
        revoked_by: auth.ctx.userId,
        revoked_reason: "revoked from the portal",
      })
      .eq("id", id)
      .eq("agency_id", auth.ctx.agency.id)
      .eq("status", "active")
      .select("id")
      .maybeSingle();
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    if (!data) return NextResponse.json({ error: "key not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const status = message.includes("service env") ? 503 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
