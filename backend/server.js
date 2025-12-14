import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRoutes from "./routes/auth.js";
import uploadRoutes from "./routes/upload.js";
import healthRoutes from "./routes/health.js";
import aiRoutes from "./routes/ai.js";
import weightRoutes from "./routes/weight.js";
dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/health", healthRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/health/weight",weightRoutes);


app.listen(4000, () => console.log("Backend running at http://localhost:4000"));
