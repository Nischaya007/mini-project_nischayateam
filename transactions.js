const express = require("express");
const Transaction = require("../models/Transaction");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Add transaction
router.post("/", authMiddleware, async (req, res, next) => {
    try {
        const newTransaction = new Transaction({
            userId: req.user.id,
            ...req.body
        });

        await newTransaction.save();
        res.status(201).json({ success: true, data: newTransaction });
    } catch (err) {
        next(err);
    }
});

// Get all user transactions
router.get("/", authMiddleware, async (req, res, next) => {
    try {
        const transactions = await Transaction.find({
            userId: req.user.id
        });

        res.json({ success: true, data: transactions });
    } catch (err) {
        next(err);
    }
});

module.exports = router;