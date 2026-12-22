const Transaction = require("../models/Transaction");
const User = require("../models/User");

// Get Dashboard Data
const getDashboardData = async (req, res) => {
    try {
        // Dashboard calculations
const transactions = await Transaction.find({
    user: req.user.id
});

// Calculate Total Income
const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

// Calculate Total Expense
const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

// Calculate Balance
const balance = totalIncome - totalExpense;

// Get Monthly Budget
const user = await User.findById(req.user.id).select("monthlyBudget");

// Get Recent 5 Transactions
const recentTransactions = await Transaction.find({
    user: req.user.id
})
.sort({ date: -1 })
.limit(5);

// Get Last 6 Months Chart Data
const monthlyData = [];

for (let i = 5; i >= 0; i--) {
    const currentDate = new Date();

    const startDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - i,
        1
    );

    const endDate = new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - i + 1,
        1
    );

    const monthTransactions = transactions.filter((item) => {
        return item.date >= startDate && item.date < endDate;
    });

    const income = monthTransactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const expense = monthTransactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    monthlyData.push({
        month: startDate.toLocaleString("en-US", {
            month: "short"
        }),
        income,
        expense
    });
}

return res.status(200).json({
    success: true,
    dashboard: {
        totalIncome,
        totalExpense,
        balance,
        monthlyBudget: user.monthlyBudget,
        recentTransactions,
        monthlyData
    }
});

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch dashboard data",
            error: error.message
        });
    }
};

module.exports = {
    getDashboardData
};