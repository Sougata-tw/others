import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      autoIndex: true // good for dev; can be false in prod
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ MongoDB connection failed ", process.env.MONGO_URI);
    console.error(error.message);
    process.exit(1); // crash app if DB fails
  }
};

export default connectDB;
