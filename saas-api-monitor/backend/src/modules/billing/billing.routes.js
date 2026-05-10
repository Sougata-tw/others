import express from "express";
import stripe from "../../config/stripe.js";
import authMiddleware from "../../middlewares/auth.middleware.js";
import Plan from "../../models/Plan.model.js";

const router = express.Router();

router.post("/checkout", authMiddleware, async (req, res) => {
  try {
    if (!stripe) {
      return res.status(503).json({
        error: "Stripe is not configured. Please set STRIPE_SECRET_KEY in your .env file."
      });
    }
    
    if (req.user.subscriptionStatus === "active") {
      return res.status(400).json({
        message: "Already subscribed",
      });
    }

    console.log("🚀 Initiating checkout for user 11 ", req.user.userId);
    const { planId } = req.body;

    const plan = await Plan.findById(planId);
    console.log("🚀 Plan found: ", plan);
    console.log("🚀 Plan id found: ", plan.stripePriceId);
    if (!plan?.stripePriceId) {
      console.log("🚀 Invalid plan or missing Stripe price ID for planId: ", plan.stripePriceId);
      return res.status(400).json({ error: "Invalid plan or missing Stripe price ID" });
    }
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "subscription",

      line_items: [
        {
          // price: "price_1Sx91SLA2gQz7ngWClbWiw3J", // stored in DB
          price: plan.stripePriceId,
          quantity: 1,
        },
      ],

      success_url: "http://localhost:3000/success",
      cancel_url: "http://localhost:3000/cancel",

      metadata: {
        userId: req.user.userId,
        planId: plan._id.toString()
      }
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error("Error creating checkout session:", error);
    res.status(500).json({ error: "Failed to create checkout session" });
  }

});

export default router;
