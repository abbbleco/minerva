/**
 * Ops CLI: create/refresh a tenant agent row and mint its WhatsApp instance token.
 *
 *   pnpm --filter @minerva/portal exec tsx scripts/provision-agent.ts \
 *     --agency acme \
 *     --name "Acme" \
 *     --dashboard-url https://acme.abbble.co.za \
 *     [--rotate] [--status provisioning|active|suspended] [--write-env /path/agent.env]
 *
 * Requires SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, WHATSAPP_TOKEN_ENC_KEY.
 * The token is printed once; only its hash and ciphertext are stored.
 */
import { writeFileSync } from "node:fs";

import { createClient } from "@supabase/supabase-js";

import { instanceEnv, provisionAgent, type AgentStatus } from "../app/lib/agent-provisioning";

function arg(name: string): string | undefined {
  const index = process.argv.indexOf(`--${name}`);
  return index > -1 ? process.argv[index + 1] : undefined;
}

function flag(name: string): boolean {
  return process.argv.includes(`--${name}`);
}

async function main() {
  const reference = arg("agency");
  if (!reference) {
    console.error(
      "usage: tsx scripts/provision-agent.ts --agency <slug|id> " +
        "[--name ...] [--dashboard-url ...] [--rotate] [--status ...] [--write-env path]"
    );
    process.exit(1);
  }

  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL;
  const service = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !service) {
    console.error("SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing");
    process.exit(1);
  }
  if (!process.env.WHATSAPP_TOKEN_ENC_KEY) {
    console.error("WHATSAPP_TOKEN_ENC_KEY missing (base64, 32 bytes)");
    process.exit(1);
  }

  const supabase = createClient(url, service, { auth: { persistSession: false } });

  const isUuid =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(reference);
  const { data: agency, error } = await supabase
    .from("agencies")
    .select("id, slug, name")
    .eq(isUuid ? "id" : "slug", reference)
    .maybeSingle();

  if (error) {
    console.error(error.message);
    process.exit(1);
  }
  if (!agency) {
    console.error(`agency not found: ${reference}`);
    process.exit(1);
  }

  const result = await provisionAgent(supabase, {
    agencyId: String(agency.id),
    name: arg("name"),
    dashboardUrl: arg("dashboard-url"),
    rotate: flag("rotate"),
    status: arg("status") as AgentStatus | undefined
  });

  console.log(`agency: ${agency.name} (${agency.slug})`);
  console.log(
    `agent:  ${result.agentId} — ${result.created ? "created" : "updated"} — status ${result.status}`
  );
  if (result.dashboardUrl) {
    console.log(`url:    ${result.dashboardUrl}`);
  } else {
    console.warn(
      "warning: no dashboard_url — the portal cannot forward WhatsApp webhooks to this\n" +
        "         container until one is set (re-run with --dashboard-url https://...)."
    );
  }

  if (!result.token) {
    console.log("\nExisting instance token kept. Pass --rotate to mint a new one.");
    return;
  }

  const envPath = arg("write-env");
  if (envPath) {
    // Keeps the secret out of terminal scrollback and CI logs.
    const body =
      Object.entries(instanceEnv(result))
        .map(([key, value]) => `${key}=${value}`)
        .join("\n") + "\n";
    writeFileSync(envPath, body, { mode: 0o600 });
    console.log(`\nWrote container env to ${envPath} (mode 0600). Token not printed.`);
    return;
  }

  console.log("\nInstance token (shown once):\n" + result.token);
  console.log("\nContainer env:");
  for (const [key, value] of Object.entries(instanceEnv(result))) {
    console.log(`${key}=${value}`);
  }
  console.log("\nSet these in Coolify, then redeploy the container.");
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
