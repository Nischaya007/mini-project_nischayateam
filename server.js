// server.js

// Import required packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Create express app
const app = express();

// Middleware
app.use(express.json()); // To read JSON data
app.use(cors()); // Allow frontend connection

// Import routes
const authRoutes = require("./routes/auth");
const transactionRoutes = require("./routes/transactions");

// Import error handler
const errorHandler = require("./middleware/errorHandler");

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);

// Error handling middleware (MUST be last)
app.use(errorHandler);

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
