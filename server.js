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

// Connect MongoDB with options
const connectDB = async () => {
  try {
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("Mongoose connection hung (strict timeout)")), 5000)
    );
    const connectPromise = mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
      socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
      connectTimeoutMS: 5000, // Connection timeout
      family: 4 // Use IPv4, skip trying IPv6
    });
    
    const conn = await Promise.race([connectPromise, timeoutPromise]);
    console.log("MongoDB Connected (Atlas)");
    return conn;
  } catch (error) {
    console.error("MongoDB Atlas connection failed:", error.message);
    console.log("IP might not be whitelisted. Starting local in-memory MongoDB fallback... (This may take 1-2 minutes on the first run to download the local database binary)");
    try {
      await mongoose.disconnect(); // Clear the hanging connection attempt
      const { MongoMemoryServer } = require("mongodb-memory-server");
      const mongoServer = await MongoMemoryServer.create();
      const uri = mongoServer.getUri();
      const conn = await mongoose.connect(uri);
      console.log("Local In-Memory MongoDB Connected! (Note: Data will be reset on restart)");
      return conn;
    } catch (fallbackError) {
      console.error("Local MongoDB fallback also failed:", fallbackError.message);
      process.exit(1);
    }
  }
};
// Seed demo user
const seedDatabase = async () => {
  try {
    const User = require("./models/user");
    const bcrypt = require("bcryptjs");
    const adminExists = await User.findOne({ email: "admin" });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash("1234", salt);
      await User.create({
        name: "Admin User",
        email: "admin",
        password: hashedPassword
      });
      console.log("Demo user 'admin' seeded.");
    }
  } catch (error) {
    console.error("Error seeding database:", error.message);
  }
};

// Start server only after DB connection
const startServer = async () => {
  await connectDB();
  await seedDatabase();
  app.listen(5000, () => {
    console.log("Server running on port 5000");
  });
};

startServer();
