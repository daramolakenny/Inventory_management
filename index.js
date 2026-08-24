import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./models/db.js";

import transactionRoutes from "./routes/transactionRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import supplierRoutes from "./routes/supplierRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import managerRoutes from "./routes/managerRoutes.js";

dotenv.config();

connectDB();
const app = express();

const Port = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("Hello World");
});


app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/auth", adminRoutes);
app.use("/api/auth", userRoutes);
app.use("/api/auth", managerRoutes);
app.use("/api/products", productRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/transactions", transactionRoutes);

app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});