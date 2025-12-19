const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
        enum: ['user', 'merchant', 'admin'],
        default: 'user',
    },
    banned: {
        type: Boolean,
        default: false,
    },
    points: {
        type: Number,
        default: 0,
    },
    totalEarned: {
        type: Number,
        default: 0,
    },
    tier: {
        type: String,
        enum: ['Bronze', 'Silver', 'Gold'],
        default: 'Bronze',
    },
    referralCode: {
        type: String,
        unique: true,
        sparse: true, // Allow multiple null values
    },
    referredBy: {
        type: String,
    },
    streak: {
        current: { type: Number, default: 0 },
        lastLogin: { type: Date },
    },
    badges: [{
        name: { type: String, required: true },
        icon: { type: String, required: true },
        earnedAt: { type: Date, default: Date.now }
    }],
    redeemedRewards: [{
        rewardId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Reward'
        },
        rewardTitle: {
            type: String,
            required: true
        },
        rewardDescription: String,
        pointsSpent: {
            type: Number,
            required: true
        },
        redeemedAt: {
            type: Date,
            default: Date.now
        },
        status: {
            type: String,
            enum: ['pending', 'processing', 'delivered', 'completed'],
            default: 'pending'
        },
        deliveryCode: String, // For digital rewards (e-books, vouchers, etc.)
        trackingInfo: String  // For physical rewards
    }],
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
