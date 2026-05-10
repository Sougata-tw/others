import ApiKey from "../models/ApiKey.model.js";
import crypto from "crypto";

export default async function apiKeyMiddleware(req, res, next) {
  const key = req.headers["x-api-key"];

  if (!key) return res.status(401).json({ message: "API key missing" });

  const keyHash = crypto.createHash("sha256").update(key).digest("hex");

  const apiKey = await ApiKey.findOne({
    keyHash,
    isActive: true
  }).populate({path:"userId", populate:{path:'planId'}});

  if (!apiKey) {
    return res.status(403).json({ message: "Invalid API key" });
  }

  // apiKey.lastUsedAt = new Date();
  // await apiKey.save();
  await ApiKey.updateOne(
    { _id: apiKey._id },
    { $set: { lastUsedAt: new Date() } }
  );
  req.apiKey = apiKey;
  next();
}
