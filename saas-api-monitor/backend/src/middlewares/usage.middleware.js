import Usage from "../models/UsageLog.model.js";
import User from "../models/User.model.js";

export default async function usageMiddleware(req, res, next) {
  try {
    console.log("Usage middleware called");

    const apiKey = req.apiKey;
    const user = apiKey.userId; // already populated

    // 🔥 1️⃣ Handle grace expiration
    if (
      user.subscriptionStatus === "past_due" &&
      user.gracePeriodEndsAt &&
      new Date() > user.gracePeriodEndsAt
    ) {
      user.planId = null; // downgrade
      user.subscriptionStatus = "expired";
      user.stripeSubscriptionId = null;
      user.gracePeriodEndsAt = null;

      await user.save();
    }

    // 🔥 2️⃣ Determine effective limit
    let dailyLimit = 0;

    if (user.subscriptionStatus === "active" && user.planId) {
      dailyLimit = user.planId.dailyLimit;
    } else {
      // fallback to Free plan
      const freePlan = await Plan.findOne({ name: "Free" });
      dailyLimit = freePlan.dailyLimit;
    }

    const today = new Date().toISOString().split("T")[0];

    // 🔥 3️⃣ Check usage BEFORE incrementing
    const existingUsage = await Usage.findOne({
      apiKeyId: apiKey._id,
      date: today,
    });

    if (existingUsage && existingUsage.requestCount >= dailyLimit) {
      return res.status(429).json({
        message: "Daily plan limit exceeded",
      });
    }

    // 🔥 4️⃣ Now increment safely
    await Usage.findOneAndUpdate(
      { apiKeyId: apiKey._id, date: today },
      { $inc: { requestCount: 1 } },
      { upsert: true }
    );

    req.user = user;
    req.todaysUsage = existingUsage ? existingUsage.requestCount + 1 : 1;
    
    next();
  } catch (err) {
    next(err);
  }
}
