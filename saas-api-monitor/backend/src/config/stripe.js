import dotenv from "dotenv";
dotenv.config();

import Stripe from "stripe";

let stripe = null;

if (process.env.STRIPE_SECRET_KEY) {
  stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  console.log("✅ Stripe initialized");
} else {
  console.warn("⚠️  STRIPE_SECRET_KEY is not set. Stripe functionality will be disabled.");
}

export default stripe;
