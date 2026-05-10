import crypto from "crypto";

export function generateApiKey() {
  return `glow_live_${crypto.randomBytes(16).toString("hex")}`;
}

export function hashApiKey(key) {
  return crypto.createHash("sha256").update(key).digest("hex");
}
