import mongoose from "mongoose";

const planSchema = new mongoose.Schema({
  name: {
    type: String,
    unique: true
  },
  dailyLimit: Number,
  price: Number,
  description: String,
  stripePriceId: {type: String, unique: true, default: null}
});

export default mongoose.model("Plan", planSchema);
