const mongoose = require('mongoose');
const User = require('./models/User');
const { getLeaderboard } = require('./controllers/gamificationController');
require('dotenv').config();

// Mock Response
const mockRes = () => {
    const res = {};
    res.json = (data) => {
        res.data = data;
        return res;
    };
    res.status = (code) => {
        res.statusCode = code;
        return res;
    };
    return res;
};

async function runTest() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');

        // Cleanup test users
        await User.deleteMany({ email: /leader_test/ });

        // User A: Earned 1000, Redeemed 900, Balance 100
        await User.create({
            name: 'Loyal Spender',
            email: 'leader_test_A@example.com',
            password: 'pass',
            points: 100, // Low balance
            totalEarned: 1000, // High lifetime
            tier: 'Gold', // Explicitly set correct tier
            referralCode: 'TEST_A_' + Math.random().toString(36).substring(7)
        });

        // User B: Earned 500, Redeemed 0, Balance 500
        await User.create({
            name: 'New Saver',
            email: 'leader_test_B@example.com',
            password: 'pass',
            points: 500, // High balance
            totalEarned: 500, // Low lifetime
            referralCode: 'TEST_B_' + Math.random().toString(36).substring(7)
        });

        console.log('Test users created.');

        // Fetch Leaderboard
        const req = {};
        const res = mockRes();
        await getLeaderboard(req, res);

        const leaderboard = res.data;
        const rankA = leaderboard.findIndex(u => u.name === 'Loyal Spender');
        const rankB = leaderboard.findIndex(u => u.name === 'New Saver');

        console.log('Leaderboard Ranks:');
        console.log(`Loyal Spender (1000 earned, 100 bal): Rank #${rankA + 1}`);
        console.log(`New Saver (500 earned, 500 bal): Rank #${rankB + 1}`);

        if (rankA < rankB) {
            console.log('SUCCESS: Loyal Spender ranks higher despite lower balance.');
        } else {
            console.error('FAIL: Leaderboard not sorting by totalEarned.');
        }

    } catch (error) {
        console.error('Test Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

runTest();
