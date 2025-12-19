const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');
const User = require('../models/User');

/**
 * Calculate user tier based on points.
 * @param {number} points - Current points balance.
 * @returns {string} - Tier name (Bronze, Silver, Gold).
 */
const calculateTier = (totalEarned) => {
    if (totalEarned >= 1000) return 'Gold';
    if (totalEarned >= 500) return 'Silver';
    return 'Bronze';
};

/**
 * Get all transaction history (Merchant only).
 */
const getAllTransactions = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (user.role !== 'merchant') {
            return res.status(403).json({ message: 'Access denied. Merchant only.' });
        }

        const history = await Transaction.find({})
            .sort({ createdAt: -1 })
            .populate('userId', 'name email'); // Join user details

        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
};

/**
 * Earn points for a user.
 */
const earnPoints = async (req, res) => {
    try {
        const { points, description } = req.body;
        const userId = req.userId;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update points
        user.points += points;
        user.totalEarned += points;
        // Update tier
        user.tier = calculateTier(user.totalEarned);
        await user.save();

        // Create transaction record
        const transaction = await Transaction.create([{
            userId,
            type: 'EARN',
            points,
            description,
        }]);

        res.status(200).json(transaction[0]);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
};

/**
 * Redeem points manually.
 */
const redeemPoints = async (req, res) => {
    try {
        const { points, description } = req.body;
        const userId = req.userId;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.points < points) {
            return res.status(400).json({ message: 'Insufficient points' });
        }

        user.points -= points;
        // user.tier = calculateTier(user.points); // Tier doesn't degrade on spend
        await user.save();

        const transaction = await Transaction.create([{
            userId,
            type: 'REDEEM',
            points,
            description,
        }]);

        res.status(200).json(transaction[0]);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
};

/**
 * Get transaction history for the current user.
 */
const getHistory = async (req, res) => {
    try {
        const history = await Transaction.find({ userId: req.userId }).sort({ createdAt: -1 });
        res.status(200).json(history);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
};

module.exports = { earnPoints, redeemPoints, getHistory, getAllTransactions };
