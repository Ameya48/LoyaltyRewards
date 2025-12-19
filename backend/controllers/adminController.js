const User = require('../models/User');
const Transaction = require('../models/Transaction');

// Helper function to calculate tier based on totalEarned
const calculateTier = (totalEarned) => {
    if (totalEarned >= 1000) return 'Gold';
    if (totalEarned >= 500) return 'Silver';
    return 'Bronze';
};

// Get all users
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select('-password')
            .sort({ createdAt: -1 });

        res.status(200).json(users);
    } catch (error) {
        console.error('Error fetching users:', error);
        res.status(500).json({ message: 'Failed to fetch users' });
    }
};

// Award points to a user
exports.awardPoints = async (req, res) => {
    try {
        const { userId, points, description } = req.body;

        if (!userId || !points || points <= 0) {
            return res.status(400).json({ message: 'Valid userId and positive points required' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update user points and totalEarned
        user.points += points;
        user.totalEarned += points;
        user.tier = calculateTier(user.totalEarned);
        await user.save();

        // Create transaction record
        await Transaction.create({
            userId: user._id,
            type: 'EARN',
            points,
            description: description || `Admin awarded ${points} points`,
        });

        res.status(200).json({
            message: `Successfully awarded ${points} points to ${user.name}`,
            user: {
                _id: user._id,
                name: user.name,
                points: user.points,
                totalEarned: user.totalEarned,
                tier: user.tier,
            }
        });
    } catch (error) {
        console.error('Error awarding points:', error);
        res.status(500).json({ message: 'Failed to award points' });
    }
};

// Ban a user
exports.banUser = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        if (user.role === 'admin') {
            return res.status(403).json({ message: 'Cannot ban admin users' });
        }

        user.banned = true;
        await user.save();

        res.status(200).json({
            message: `User ${user.name} has been banned`,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                banned: user.banned,
            }
        });
    } catch (error) {
        console.error('Error banning user:', error);
        res.status(500).json({ message: 'Failed to ban user' });
    }
};

// Unban a user
exports.unbanUser = async (req, res) => {
    try {
        const { userId } = req.params;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.banned = false;
        await user.save();

        res.status(200).json({
            message: `User ${user.name} has been unbanned`,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                banned: user.banned,
            }
        });
    } catch (error) {
        console.error('Error unbanning user:', error);
        res.status(500).json({ message: 'Failed to unban user' });
    }
};
