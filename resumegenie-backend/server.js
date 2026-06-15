require("dotenv").config();

const express = require("express");
const cors = require("cors");
const Razorpay = require("razorpay");

const connectDB = require("./config/db");

const app = express();

// DB connect
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// 🔐 Auth Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// 📄 Resume Routes
const resumeRoutes = require("./routes/resumeRoutes");
app.use("/api/resume", resumeRoutes);

// 💳 Razorpay Setup
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 💳 Create Order API (Razorpay)
app.post("/api/payment/create-order", async (req, res) => {
  const options = {
    amount: 19900, // ₹199 in paise
    currency: "INR",
  };

  try {
    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating order" });
  }
});

// Test route
app.get("/", (req, res) => {
  res.send("Server running 🚀");
});

// Start server
app.listen(5000, () => {
  console.log("Server started on port 5000 🚀");
});