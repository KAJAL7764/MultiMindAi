import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import aiRouter from "./routes/aiRoutes.js";
import connectCloudinary from "./config/cloudinary.js";


// import { clerkMiddleware, requireAuth } from '@clerk/express'

dotenv.config();

const app = express();

await connectCloudinary();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());


// Routes
app.get("/", (req, res) => {
  res.send("🚀 Backend is running!");
});

app.use(requireAuth());
app.use("/api/ai", aiRouter);


// Server Start
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
