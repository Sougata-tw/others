import Plan from "../models/Plan.model.js";

export default async function seedPlans() {
  const count = await Plan.countDocuments();
  if (count) return;

  await Plan.insertMany([
    { name: "Free", dailyLimit: 100, price: 0 },
    { name: "Pro", dailyLimit: 5000, price: 29 },
    { name: "Enterprise", dailyLimit: 999999, price: 99 }
  ]);

  console.log("✅ Plans seeded");
}
