/**
 * Instance-token minting and custody rules (no database, no Next runtime).
 *
 * The provisioning flow's security property is that the raw token is shown once and only
 * a hash + ciphertext persist; these tests pin that behaviour so a future refactor cannot
 * quietly start storing plaintext.
 */
import assert from "node:assert/strict";
import test from "node:test";

import { instanceEnv, mintInstanceToken, type ProvisionResult } from "../app/lib/agent-provisioning";
import { decryptInstanceToken, encryptInstanceToken } from "../app/lib/whatsapp-crypto";

process.env.WHATSAPP_TOKEN_ENC_KEY = Buffer.alloc(32, 7).toString("base64");
process.env.PORTAL_PUBLIC_URL = "https://portal.example.test/";

test("mintInstanceToken is prefixed, URL-safe and unique", () => {
  const first = mintInstanceToken();
  const second = mintInstanceToken();

  assert.match(first, /^wai_[A-Za-z0-9_-]{40,}$/);
  assert.notEqual(first, second);
});

test("instance token round-trips through the portal ciphertext", () => {
  const token = mintInstanceToken();
  const ciphertext = encryptInstanceToken(token);

  assert.notEqual(ciphertext, token);
  assert.ok(!ciphertext.includes(token));
  assert.equal(decryptInstanceToken(ciphertext), token);
});

test("instanceEnv exposes the token only when one was just minted", () => {
  const issued: ProvisionResult = {
    agentId: "agent-1",
    created: true,
    tokenIssued: true,
    token: "wai_test",
    dashboardUrl: null,
    status: "provisioning"
  };
  const kept: ProvisionResult = { ...issued, created: false, tokenIssued: false, token: null };

  const withToken = instanceEnv(issued);
  assert.equal(withToken.WHATSAPP_INSTANCE_TOKEN, "wai_test");
  assert.equal(withToken.WHATSAPP_PORTAL_URL, "https://portal.example.test");

  const withoutToken = instanceEnv(kept);
  assert.equal(withoutToken.WHATSAPP_INSTANCE_TOKEN, undefined);
});
