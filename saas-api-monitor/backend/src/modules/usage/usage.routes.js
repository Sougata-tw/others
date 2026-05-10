import express from "express";
import apiKeyMiddleware from "../../middlewares/apiKey.middleware.js";
import usageMiddleware from "../../middlewares/usage.middleware.js";

const router = express.Router();

router.get(
  "/data",
  apiKeyMiddleware,
  usageMiddleware,
  (req, res) => {
    res.json({ message: "Protected SaaS data 🚀" });
  }
);
router.get("/me", apiKeyMiddleware,usageMiddleware, (req, res) => {
  console.log("API Key Info:", req.user);
  res.json({ email: req.user.email, plan: req.user.planId.name, dailyLimit: req.user.planId.dailyLimit, todaysUsage: req.todaysUsage });   
});

export default router;
