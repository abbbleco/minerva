import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

/**
 * AES-256-GCM for the per-container instance token the portal needs in order to forward
 * verified webhooks. The hash in `agency_agents.instance_token_hash` is for INBOUND auth;
 * this ciphertext is the only copy that can be decrypted, and only with the portal key.
 *
 * Format: base64(iv):base64(tag):base64(ciphertext)
 */

function key(): Buffer {
  const raw = (process.env.WHATSAPP_TOKEN_ENC_KEY ?? "").trim();
  if (!raw) {
    throw new Error("WHATSAPP_TOKEN_ENC_KEY missing (base64, 32 bytes)");
  }
  const buffer = Buffer.from(raw, "base64");
  if (buffer.length !== 32) {
    throw new Error("WHATSAPP_TOKEN_ENC_KEY must decode to 32 bytes");
  }
  return buffer;
}

export function encryptInstanceToken(token: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  const encrypted = Buffer.concat([cipher.update(token, "utf8"), cipher.final()]);
  return [
    iv.toString("base64"),
    cipher.getAuthTag().toString("base64"),
    encrypted.toString("base64")
  ].join(":");
}

export function decryptInstanceToken(value: string): string {
  const [ivPart, tagPart, dataPart] = (value ?? "").split(":");
  if (!ivPart || !tagPart || !dataPart) {
    throw new Error("malformed instance token ciphertext");
  }
  const decipher = createDecipheriv("aes-256-gcm", key(), Buffer.from(ivPart, "base64"));
  decipher.setAuthTag(Buffer.from(tagPart, "base64"));
  return Buffer.concat([
    decipher.update(Buffer.from(dataPart, "base64")),
    decipher.final()
  ]).toString("utf8");
}
