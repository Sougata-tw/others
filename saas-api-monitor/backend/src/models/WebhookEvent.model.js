import mongoose from "mongoose";
const webhookEventSchema = new mongoose.Schema({
  eventId: {
    type: String,
    unique: true,
  },
  type: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("WebhookEvent", webhookEventSchema);
