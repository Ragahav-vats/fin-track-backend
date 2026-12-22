
const express = require("express");
const router = express.Router();

const {
    updateBudget,
    getBudget
} = require("../controllers/budgetController");

const authMiddleware = require("../middleware/authMiddleware");

// Set / Update Monthly Budget
router.put("/", authMiddleware, updateBudget);

// Get Monthly Budget
router.get("/", authMiddleware, getBudget);

module.exports = router;
