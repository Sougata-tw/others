import express from "express";
import stripe from "../../config/stripe.js";
import User from "../../models/User.model.js";
import Plan from "../../models/Plan.model.js";
import WebhookEvent from "../../models/WebhookEvent.model.js";
const router = express.Router();

router.post(
  "/stripe",
  express.raw({ type: "application/json" }),
  async (req, res) => {
    if (!stripe) {
      return res.status(503).json({
        error: "Stripe is not configured. Please set STRIPE_SECRET_KEY in your .env file."
      });
    }

    const sig = req.headers["stripe-signature"];

    let event;

    try {
      event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );
    } catch (err) {
      console.log("Error in event");

      return res.status(400).send(`Webhook Error`);
    }
    // Idempotent Webhooks
    const eventId = event.id;

    const existingEvent = await WebhookEvent.findOne({ eventId });

    if (existingEvent) {
      return res.json({ received: true }); // already processed
    }

    await WebhookEvent.create({
      eventId,
      type: event.type,
    });
    
    // 🎯 payment success
    // if (event.type === "checkout.session.completed") {
    //   const session = event.data.object;

    //   const userId = session.metadata.userId;
    //   const planId = session.metadata.planId;

    //   if (!userId || !planId) {
    //     console.log("⚠️ Missing metadata (probably Stripe CLI test)");
    //     return res.json({ received: true });
    //   }

    //   await User.findByIdAndUpdate(userId, {
    //     planId
    //   });

    //   console.log("✅ Plan upgraded! user id ", userId, " Plan Id ", planId);
    // }

    const session = event.data.object;
    const plan = await Plan.findById(session.metadata.planId);
    switch (event.type) {
      // ✅ Successful subscription start
      case "checkout.session.completed": {

        console.log("Session ", session);

        await User.findByIdAndUpdate(session.metadata.userId, {
          plan: plan.name,
          planId: session.metadata.planId,
          subscriptionStatus: "active",
          stripeSubscriptionId: session.subscription,

          // stripeCustomerId: session.customer,
          gracePeriodEndsAt: null,
        });

        break;
      }

      // ❌ Payment failed → start grace
      case "invoice.payment_failed": {
        const invoice = event.data.object;
        console.log("🚀 Payment succeeded for subscription ", invoice.subscription);

        await User.findOneAndUpdate(
          { stripeSubscriptionId: invoice.subscription },
          {
            // plan: plan.name,
            // planId: session.metadata.planId,
            subscriptionStatus: "past_due",
            gracePeriodEndsAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          }
        );

        break;
      }

      // 🔁 Payment recovered
      case "invoice.payment_succeeded": {
        const invoice = event.data.object;
        console.log("🚀 Payment succeeded for subscription ", invoice.subscription);

        await User.findOneAndUpdate(
          { stripeSubscriptionId: invoice.subscription },
          {
            // plan: plan.name,
            // planId: session.metadata.planId,
            subscriptionStatus: "active",
            gracePeriodEndsAt: null,
          }
        );

        break;
      }

      // 🚫 Subscription cancelled
      case "customer.subscription.deleted": {
        const subscription = event.data.object;

        await User.findOneAndUpdate(
          { stripeSubscriptionId: subscription.id },
          {
            plan: "free",
            subscriptionStatus: "cancelled",
            stripeSubscriptionId: null,
            gracePeriodEndsAt: null,
          }
        );

        break;
      }
    }


    res.json({ received: true });
  }
);

export default router;
