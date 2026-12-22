
const Transaction = require("../models/Transaction");
const mongoose = require("mongoose");

// Add Transaction
const addTransaction = async (req, res) => {
    try {
        const {
            title,
            amount,
            type,
            category,
            date,
            description
        } = req.body;

        // Check required fields
        if (!title || amount === undefined || !type || !category) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        // Create transaction
        const transaction = await Transaction.create({
            user: req.user.id,
            title,
            amount,
            type,
            category,
            date,
            description
        });

        return res.status(201).json({
            success: true,
            message: "Transaction added successfully",
            transaction
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to add transaction",
            error: error.message
        });
    }
};


// Get All Transactions
const getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({
            user: req.user.id
        }).sort({ date: -1 });

        return res.status(200).json({
            success: true,
            count: transactions.length,
            transactions
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch transactions",
            error: error.message
        });
    }
};

// Get Single Transaction
const getSingleTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid transaction ID"
            });
        }

        // Find transaction belonging to logged-in user
        const transaction = await Transaction.findOne({
            _id: id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        return res.status(200).json({
            success: true,
            transaction
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch transaction",
            error: error.message
        });
    }
};


// Update Transaction
const updateTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate Transaction ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid transaction ID"
            });
        }

        // Allowed fields for update
        const allowedFields = [
            "title",
            "amount",
            "type",
            "category",
            "date",
            "description"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        if (Object.keys(updateData).length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide fields to update"
            });
        }

        // Update transaction
        const transaction = await Transaction.findOneAndUpdate(
            {
                _id: id,
                user: req.user.id
            },
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        );

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Transaction updated successfully",
            transaction
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update transaction",
            error: error.message
        });
    }
};


// Delete Transaction
const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate Transaction ID
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid transaction ID"
            });
        }

        // Delete transaction belonging to logged-in user
        const transaction = await Transaction.findOneAndDelete({
            _id: id,
            user: req.user.id
        });

        if (!transaction) {
            return res.status(404).json({
                success: false,
                message: "Transaction not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Transaction deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to delete transaction",
            error: error.message
        });
    }
};



module.exports = { 
    addTransaction,
    getAllTransactions,
    getSingleTransaction,
    updateTransaction,
    deleteTransaction
 };
