import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { app, server } from "./lib/socket.js";
import { connectDB } from "./lib/db.js";
import authRoutes from "./routes/auth.route.js";
import messageRoutes from "./routes/message.route.js";
import cookieParser from "cookie-parser";
import cors from "cors";

const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost", "http://127.0.0.1"],
  credentials: true,
}));;

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);

connectDB();

server.listen(PORT, "0.0.0.0", () => {
  console.log("Server is running on PORT: " + PORT);
});