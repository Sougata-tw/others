import dotenv from "dotenv";
dotenv.config();
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import seedPlans from "./src/config/seedPlans.js";


const PORT = process.env.PORT || 5000;

await connectDB();
// await seedPlans();
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
