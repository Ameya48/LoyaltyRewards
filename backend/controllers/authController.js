const User = require('../models/User');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const crypto = require('crypto');
const Transaction = require('../models/Transaction');

/**
 * Register a new user.
 * Handles password hashing, referral logic, and initial token generation.
 */
const register = async (req, res) => {
    try {
        const { name, email, password, referralCode } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);
        // Generate unique referral code
        const newReferralCode = crypto.randomBytes(4).toString('hex').toUpperCase();

        let initialPoints = 0;
        let referredByUserId = null;

        // Handle Referral Logic
        if (referralCode) {
            const referrer = await User.findOne({ referralCode });
            if (referrer) {
                referredByUserId = referrer._id;
                initialPoints = 50; // Bonus for new user

                // Bonus for referrer
                referrer.points += 50;
                referrer.totalEarned += 50;
                await referrer.save();

                // Record referrer transaction
                await Transaction.create({
                    userId: referrer._id,
                    type: 'EARN',
                    points: 50,
                    description: `Referral Bonus: ${email}`,
                });
            }
        }

        // Create new user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            points: initialPoints,
            totalEarned: initialPoints,
            referralCode: newReferralCode,
            referredBy: referredByUserId,
        });

        // Record welcome bonus transaction if applicable
        if (initialPoints > 0) {
            await Transaction.create({
                userId: user._id,
                type: 'EARN',
                points: initialPoints,
                description: 'Welcome Bonus (Referral)',
            });
        }

        // Generate JWT Token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({ result: user, token });
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
        console.log(error);
    }
};

/**
 * Login user.
 * Verifies credentials and returns JWT token.
 */
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Check if user is banned
        if (user.banned) {
            return res.status(403).json({ message: 'Your account has been banned. Please contact support.' });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { email: user.email, id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        res.status(200).json({ result: user, token });
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
        console.log(error);
    }
};

/**
 * Get current user profile.
 * Protected route.
 */
const getProfile = async (req, res) => {
    try {
        const user = await User.findById(req.userId);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
};

/**
 * Redeem a referral code after registration.
 */
const redeemReferral = async (req, res) => {
    try {
        const { referralCode } = req.body;
        const userId = req.userId;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.referredBy) {
            return res.status(400).json({ message: 'You have already redeemed a referral code' });
        }

        if (user.referralCode === referralCode) {
            return res.status(400).json({ message: 'You cannot redeem your own code' });
        }

        const referrer = await User.findOne({ referralCode });
        if (!referrer) {
            return res.status(404).json({ message: 'Invalid referral code' });
        }

        // Apply updates
        user.referredBy = referrer._id;
        user.points += 50;
        user.totalEarned += 50;
        // Recalculate tier (simplified inline logic or we could export calculateTier)
        if (user.totalEarned >= 1000) user.tier = 'Gold';
        else if (user.totalEarned >= 500) user.tier = 'Silver';
        await user.save();

        referrer.points += 50;
        referrer.totalEarned += 50;
        if (referrer.totalEarned >= 1000) referrer.tier = 'Gold';
        else if (referrer.totalEarned >= 500) referrer.tier = 'Silver';
        await referrer.save();

        // Transactions
        await Transaction.create([{
            userId: user._id,
            type: 'EARN',
            points: 50,
            description: `eRef: ${referrer.name || 'Friend'}`, // Short description for UI
        }, {
            userId: referrer._id,
            type: 'EARN',
            points: 50,
            description: `Ref Bonus: ${user.name || 'New User'}`,
        }]);

        res.status(200).json({ message: 'Referral code redeemed! +50 points', points: user.points });

    } catch (error) {
        res.status(500).json({ message: 'Server error' });
        console.error(error);
    }
};

module.exports = { register, login, getProfile, redeemReferral };
