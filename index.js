
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const server = express();

const authMiddleware = require("./middleware/authMiddleware");

const authRoutes = require("./routes/authRoutes");
const transactionRoutes = require("./routes/transactionRoutes");
const budgetRoutes = require("./routes/budgetRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const profileRoutes = require("./routes/profileRoutes");

// Middleware
server.use(cors());
server.use(express.json());
server.use(express.urlencoded({ extended: false }));

server.use("/api/auth", authRoutes);
server.use("/api/transactions", transactionRoutes);
server.use("/api/budget", budgetRoutes);
server.use("/api/dashboard", dashboardRoutes);
server.use("/api/profile", profileRoutes);

// Test API
server.get("/", (req, res) => {
    res.send("<h1>FinTrack Backend is Running!</h1>");
});

// Protected Test API
server.get("/api/protected", authMiddleware, (req, res) => {
    res.status(200).json({
        success: true,
        message: "You have accessed a protected route!",
        user: req.user
    });
});

// Database Connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        server.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.log("Server Error:", error.message);
    }
};

startServer();
