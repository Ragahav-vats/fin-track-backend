
const express = require("express");
const router = express.Router();

const { addTransaction, getAllTransactions, getSingleTransaction, updateTransaction, deleteTransaction } = require("../controllers/transactionController");
const authMiddleware = require("../middleware/authMiddleware");

// Add Transaction API
router.post("/", authMiddleware, addTransaction);
// Get All Transactions API
router.get("/", authMiddleware, getAllTransactions);
// Get Single Transaction API
router.get("/:id", authMiddleware, getSingleTransaction);
// Update Transaction API
router.put("/:id", authMiddleware, updateTransaction);
// Delete Transaction API
router.delete("/:id", authMiddleware, deleteTransaction);

module.exports = router;
