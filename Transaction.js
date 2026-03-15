const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    merchant: String,
    category: String,
    amount: Number,
    reward: Number,
    date: Date
}, { timestamps: true });

module.exports = mongoose.model("Transaction", transactionSchema);