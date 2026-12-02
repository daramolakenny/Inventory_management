import mongoose from "mongoose";
import dotenv from "dotenv";

// console.log("I AM RUNNING THE CORRECT DB.JS FILE");

dotenv.config();

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB Connected:", conn.connection.host);

  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
