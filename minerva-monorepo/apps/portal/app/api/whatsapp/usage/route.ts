import { envNumber } from "@minerva/billing";
import { NextRequest, NextResponse } from "next/server";

import { resolveWhatsAppInstance, serviceClient } from "@/app/lib/whatsapp-instance";

export const dynamic = "force-dynamic";

interface BucketInput {
  category?: string;
  pricing_type?: string;
  subtype?: string;
  messages?: number;
}

interface BucketResult {
  category: string;
  pricing_type: string;
  subtype: string;
  messages: number;
  delta: number;
  charged_usd: number;
}

/**
 * Usage mirror + credit debit for one bot period.
 *
 * The container reports ABSOLUTE delivered-message counts per bucket, never deltas. The
 * portal compares them with what it stored, bills only the difference, and writes a ledger
 * line whose `request_id` includes the new absolute count — so a retried report is a no-op
 * instead of a double charge.
 *
 * Pricing lives here, not in the container: `WHATSAPP_SERVICE_RATE_USD` and
 * `WHATSAPP_MARKUP_PERCENT` are portal configuration, and the debit lands on the same
 * credit balance the subscription already funds.
 */
export async function POST(request: NextRequest) {
  const resolved = await resolveWhatsAppInstance(request);
  if (!resolved.ok) {
    return NextResponse.json({ error: resolved.error }, { status: resolved.status });
  }
  const { instance } = resolved;

  let body: {
    period?: string;
    bot_id?: string;
    phone_number_id?: string;
    buckets?: BucketInput[];
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const period = String(body.period ?? "");
  const botId = String(body.bot_id ?? "");
  if (!/^\d{4}-\d{2}$/.test(period)) {
    return NextResponse.json({ error: "invalid_period" }, { status: 422 });
  }
  if (!botId) {
    return NextResponse.json({ error: "missing_bot_id" }, { status: 422 });
  }

  const buckets = Array.isArray(body.buckets) ? body.buckets : [];
  const supabase = serviceClient();
  const rate = envNumber("WHATSAPP_SERVICE_RATE_USD", 0);
  const markup = envNumber("WHATSAPP_MARKUP_PERCENT", 0);

  let charged = 0;
  const applied: BucketResult[] = [];

  for (const bucket of buckets) {
    const category = String(bucket.category ?? "unknown").slice(0, 40);
    const pricingType = String(bucket.pricing_type ?? "unknown").slice(0, 40);
    const subtype = String(bucket.subtype ?? "").slice(0, 40);
    const reported = Math.max(0, Math.trunc(Number(bucket.messages) || 0));
    if (!reported) {
      continue;
    }

    const { data: existing, error: readError } = await supabase
      .from("whatsapp_usage")
      .select("messages")
      .match({
        agency_id: instance.agencyId,
        bot_id: botId,
        period,
        category,
        pricing_type: pricingType,
        subtype
      })
      .maybeSingle();

    if (readError) {
      return NextResponse.json({ error: readError.message }, { status: 500 });
    }

    const previous = Number((existing as { messages?: number } | null)?.messages ?? 0);
    const next = Math.max(previous, reported);
    if (next === previous) {
      continue;
    }

    const { error: writeError } = await supabase.from("whatsapp_usage").upsert(
      {
        agency_id: instance.agencyId,
        bot_id: botId,
        phone_number_id: String(body.phone_number_id ?? ""),
        period,
        category,
        pricing_type: pricingType,
        subtype,
        messages: next,
        updated_at: new Date().toISOString()
      },
      { onConflict: "agency_id,bot_id,period,category,pricing_type,subtype" }
    );

    if (writeError) {
      return NextResponse.json({ error: writeError.message }, { status: 500 });
    }

    const delta = next - previous;
    let bucketCharge = 0;

    if (pricingType === "regular" && rate > 0) {
      bucketCharge = delta * rate * (1 + markup / 100);
      const { error: ledgerError } = await supabase.rpc("agency_credits_apply", {
        p_agency_id: instance.agencyId,
        p_amount: -bucketCharge,
        p_kind: "whatsapp",
        p_model: null,
        p_tokens: {
          period,
          category,
          pricing_type: pricingType,
          subtype,
          messages: delta,
          rate_usd: rate,
          markup_percent: markup
        },
        // Unique per absolute count: a retry of the same report is ignored by the
        // ledger's partial unique index instead of charging twice.
        p_request_id: `wa:${botId}:${period}:${category}:${pricingType}:${subtype}:${next}`
      });

      if (ledgerError) {
        return NextResponse.json({ error: ledgerError.message }, { status: 500 });
      }
      charged += bucketCharge;
    }

    applied.push({
      category,
      pricing_type: pricingType,
      subtype,
      messages: next,
      delta,
      charged_usd: Number(bucketCharge.toFixed(6))
    });
  }

  return NextResponse.json({
    ok: true,
    agency_id: instance.agencyId,
    period,
    bot_id: botId,
    rate_usd: rate,
    markup_percent: markup,
    charged_usd: Number(charged.toFixed(6)),
    buckets: applied
  });
}
