import express from "express";
import routes from "./routes.js";
import webhookRoutes from "./modules/webhook/webhook.routes.js";
const app = express();
// 🔥 1. WEBHOOK FIRST (raw body)
app.use(
  "/api/webhook",
  express.raw({ type: "application/json" }),
  webhookRoutes
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔹 All routes come from here
app.use("/api", routes);

export default app;
