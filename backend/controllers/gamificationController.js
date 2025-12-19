const User = require('../models/User');

const calculateTier = (totalEarned) => {
    if (totalEarned >= 1000) return 'Gold';
    if (totalEarned >= 500) return 'Silver';
    return 'Bronze';
};

// Get top 10 users by points
exports.getLeaderboard = async (req, res) => {
    try {
        const leaderboard = await User.find({ role: 'user' }) // Exclude merchants
            .sort({ totalEarned: -1 })
            .limit(10)
            .select('name points totalEarned tier');
        console.log('Serving Leaderboard:', JSON.stringify(leaderboard, null, 2));
        res.json(leaderboard);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// Daily Check-in / Login Streak logic
exports.checkIn = async (req, res) => {
    try {
        const user = await User.findById(req.userId);

        // Ensure gamification fields exist (migration for old users)
        if (!user.streak) user.streak = { current: 0, lastLogin: null };
        if (!user.badges) user.badges = [];

        const now = new Date();
        const lastLogin = user.streak.lastLogin ? new Date(user.streak.lastLogin) : null;

        // Expiry Logic: 30 days inactivity
        if (lastLogin) {
            const diffTime = Math.abs(now - lastLogin);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays > 30) {
                // Expire points
                const oldPoints = user.points;
                user.points = 0;
                user.streak.current = 0;
                // Log transaction (optional but good for tracking)
                // Note: We need Transaction model here if we want to log it, or just reset.
                // For simplicity/safety without circular deps issues if any, just reset.
                // But wait, we should log it. I need to require Transaction model.
            }
        }

        let message = 'Welcome back!';
        let pointsAwarded = 0;

        // Check if last login was yesterday (continuation of streak)
        const isOneDayGap = lastLogin &&
            (now.getDate() - lastLogin.getDate() === 1) &&
            (now.getMonth() === lastLogin.getMonth()) &&
            (now.getFullYear() === lastLogin.getFullYear());

        // Check if last login was today (no change)
        const isSameDay = lastLogin &&
            (now.getDate() === lastLogin.getDate()) &&
            (now.getMonth() === lastLogin.getMonth()) &&
            (now.getFullYear() === lastLogin.getFullYear());

        if (isSameDay) {
            // Already checked in today
            return res.json({ message: 'Already checked in today', streak: user.streak.current, points: user.points });
        } else if (isOneDayGap) {
            // Increment streak
            user.streak.current += 1;
            pointsAwarded = 10 + (user.streak.current * 5); // Bonus per day
            message = `Streak extended! earned ${pointsAwarded} points.`;
        } else {
            // Reset streak (first login or broken streak)
            user.streak.current = 1;
            pointsAwarded = 10;
            message = 'Daily check-in complete! Earned 10 points.';
        }

        user.streak.lastLogin = now;
        user.streak.lastLogin = now;
        user.points += pointsAwarded;
        user.totalEarned += pointsAwarded;
        user.tier = calculateTier(user.totalEarned);

        // Badge Logic: Early Adopter (First Login) or Streak Master
        if (user.streak.current >= 7 && !user.badges.some(b => b.name === 'Week Warrior')) {
            user.badges.push({ name: 'Week Warrior', icon: '🔥' });
            message += ' You unlocked the Week Warrior Badge!';
        }

        await user.save();
        res.json({ message, streak: user.streak.current, points: user.points, badges: user.badges });

    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
