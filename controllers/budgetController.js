
const User = require("../models/User");

// Set / Update Monthly Budget
const updateBudget = async (req, res) => {
    try {
        const { monthlyBudget } = req.body;

        // Validate budget
        if (
            monthlyBudget === undefined ||
            typeof monthlyBudget !== "number" ||
            !Number.isFinite(monthlyBudget) ||
            monthlyBudget < 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid monthly budget"
            });
        }

        // Update logged-in user's budget
        const user = await User.findByIdAndUpdate(
            req.user.id,
            { monthlyBudget },
            {
                new: true,
                runValidators: true
            }
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Monthly budget updated successfully",
            monthlyBudget: user.monthlyBudget
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to update budget",
            error: error.message
        });
    }
};

// Get Monthly Budget
const getBudget = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select(
            "monthlyBudget"
        );

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            monthlyBudget: user.monthlyBudget
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch budget",
            error: error.message
        });
    }
};

module.exports = {
    updateBudget,
    getBudget
};
