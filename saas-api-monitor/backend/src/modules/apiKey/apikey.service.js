import { log } from "console";
import ApiKey from "../../models/ApiKey.model.js";
import { generateApiKey, hashApiKey } from "../../utils/generateApiKey.js";

export async function createApiKey(userId, name) {
  console.log("Creating API key for user:", userId, "with name:", name);
  const rawKey = generateApiKey();
  const keyHash = hashApiKey(rawKey);

  await ApiKey.create({
    userId,
    keyHash,
    name
  });

  return rawKey; // show only once
}
export async function getApiKeys(userId) {
  const keys = await ApiKey.find({ userId }).select("-keyHash");
  return keys;
}
