import { createApiKey,getApiKeys } from "./apikey.service.js";

export async function createKey(req, res) {

  const rawKey = await createApiKey(req.user.userId, req.body.name);
  res.json({ apiKey: rawKey });
}

export async function getKeys(req, res) {
  const keys = await getApiKeys(req.user.userId);
  res.json({ apiKeys: keys });
}
