
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Main route
app.get("/", (req, res) => {
  res.send("CampusConnect Backend is Running!");
});

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "CampusConnect API is working!"
  });
});

// Student authentication routes
app.use("/api/auth", authRoutes);

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully!");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`CampusConnect server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
  });
