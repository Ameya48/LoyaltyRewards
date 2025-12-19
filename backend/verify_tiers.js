const mongoose = require('mongoose');
const User = require('./models/User');
const { earnPoints, redeemPoints } = require('./controllers/transactionController');
require('dotenv').config();

// Mock Request/Response
const mockReq = (userId, body) => ({ userId, body });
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

        // Cleanup test user
        await User.deleteMany({ email: 'tier_test@example.com' });

        // 1. Create User (Bronze)
        const user = await User.create({
            name: 'Tier Tester',
            email: 'tier_test@example.com',
            password: 'pass',
            points: 0,
            totalEarned: 0,
            tier: 'Bronze',
            referralCode: 'TIER_TEST_' + Math.floor(Math.random() * 10000)
        });
        console.log(`Created User: ${user.tier} (Total: ${user.totalEarned})`);

        // 2. Earn 600 Points -> Should be Silver
        console.log('--- Earning 600 Points ---');
        let req = mockReq(user._id, { points: 600, description: 'Big Earn' });
        let res = mockRes();
        await earnPoints(req, res);

        const userAfterEarn = await User.findById(user._id);
        if (userAfterEarn.tier === 'Silver') {
            console.log('SUCCESS: Tier upgraded to Silver.');
        } else {
            console.error(`FAIL: Expected Silver, got ${userAfterEarn.tier}`);
        }

        // 3. Redeem 500 Points -> Should remain Silver (Balance: 100, Total: 600)
        console.log('--- Redeeming 500 Points ---');
        req = mockReq(user._id, { points: 500, description: 'Big Spend' });
        res = mockRes();
        await redeemPoints(req, res);

        const userAfterRedeem = await User.findById(user._id);
        console.log(`After Redeem: Balance=${userAfterRedeem.points}, Total=${userAfterRedeem.totalEarned}, Tier=${userAfterRedeem.tier}`);

        if (userAfterRedeem.tier === 'Silver') {
            console.log('SUCCESS: Tier remained Silver after spending.');
        } else {
            console.error(`FAIL: Tier downgraded to ${userAfterRedeem.tier}`);
        }

    } catch (error) {
        console.error('Test Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

runTest();
