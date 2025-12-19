const mongoose = require('mongoose');
const Reward = require('../models/Reward');
const User = require('../models/User');
const Transaction = require('../models/Transaction');


/**
 * Get all available rewards.
 */
const getRewards = async (req, res) => {
    try {
        const rewards = await Reward.find();
        res.status(200).json(rewards);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
};

/**
 * Redeem a specific reward.
 * Deducts points, updates tier, records transaction, and adds to user's inbox.
 */
const redeemReward = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.userId;

        // Find reward
        const reward = await Reward.findById(id);
        if (!reward) {
            return res.status(404).json({ message: 'Reward not found' });
        }

        // Find user
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if user has enough points
        if (user.points < reward.pointsRequired) {
            return res.status(400).json({
                message: `Insufficient points. You have ${user.points} points but need ${reward.pointsRequired} points.`
            });
        }

        // Deduct points
        user.points -= reward.pointsRequired;

        // Recalculate tier based on totalEarned (lifetime points)
        if (user.totalEarned >= 1000) user.tier = 'Gold';
        else if (user.totalEarned >= 500) user.tier = 'Silver';
        else user.tier = 'Bronze';

        // Generate delivery code (for digital rewards like vouchers, e-books, etc.)
        const deliveryCode = `${reward.title.substring(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

        // Add to user's redeemed rewards inbox
        user.redeemedRewards.push({
            rewardId: reward._id,
            rewardTitle: reward.title,
            rewardDescription: reward.description,
            pointsSpent: reward.pointsRequired,
            redeemedAt: new Date(),
            status: 'pending',
            deliveryCode: deliveryCode,
            trackingInfo: null
        });

        // Save user
        await user.save();

        // Record transaction
        await Transaction.create({
            userId,
            type: 'REDEEM',
            points: -reward.pointsRequired, // Negative for redemption
            description: `Redeemed: ${reward.title}`,
        });

        res.status(200).json({
            message: 'Reward redeemed successfully!',
            user: {
                points: user.points,
                tier: user.tier,
                totalEarned: user.totalEarned
            },
            reward: {
                title: reward.title,
                pointsRequired: reward.pointsRequired
            },
            deliveryCode: deliveryCode,
            redemptionDetails: {
                status: 'pending',
                message: 'Your reward will be processed shortly. Check "My Rewards" for delivery details.'
            }
        });
    } catch (error) {
        console.error('Error redeeming reward:', error);
        res.status(500).json({
            message: 'Something went wrong while redeeming the reward',
            error: error.message
        });
    }
};

/**
 * Get user's redeemed rewards (inbox).
 */
const getMyRewards = async (req, res) => {
    try {
        const userId = req.userId;

        const user = await User.findById(userId).select('redeemedRewards');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Sort by redemption date (newest first)
        const redeemedRewards = user.redeemedRewards.sort((a, b) =>
            new Date(b.redeemedAt) - new Date(a.redeemedAt)
        );

        res.status(200).json({
            rewards: redeemedRewards,
            total: redeemedRewards.length
        });
    } catch (error) {
        console.error('Error fetching redeemed rewards:', error);
        res.status(500).json({
            message: 'Something went wrong while fetching your rewards',
            error: error.message
        });
    }
};

module.exports = { getRewards, redeemReward, getMyRewards };
