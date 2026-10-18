import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

// Load .env values and connect to the database
dotenv.config();
connectDB();

const app = express();

// Middlewares
app.use(cors({ origin: [process.env.CLIENT_URL, process.env.ADMIN_URL] }));
app.use(express.json()); // lets us read JSON from req.body

// Test route
app.get("/", (req, res) => {
  res.json({ success: true, message: "Sindhi Dress Store API is running" });
});


// Routes will be added here

// Error middlewares must always be LAST
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});