const express = require("express");
const router = express.Router();

const {
    getDashboardData
} = require("../controllers/dashboardController");

const authMiddleware = require("../middleware/authMiddleware");

// Get Dashboard Data
router.get("/", authMiddleware, getDashboardData);

module.exports = router;