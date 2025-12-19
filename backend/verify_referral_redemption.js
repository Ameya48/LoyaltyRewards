const mongoose = require('mongoose');
const User = require('./models/User');
const { register, redeemReferral } = require('./controllers/authController');
const Transaction = require('./models/Transaction');

require('dotenv').config();

// Mock Request/Response
const mockReq = (body = {}, userId = null) => ({
    body,
    userId, // Simulate authenticated user
});

const mockRes = () => {
    const res = {};
    res.statusCode = 200;
    res.data = {};
    res.status = (code) => {
        res.statusCode = code;
        return res;
    };
    res.json = (data) => {
        res.data = data;
        return res;
    };
    return res;
};

async function runTest() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');

        // Cleanup
        await User.deleteMany({ email: { $in: ['referral_tester_1@example.com', 'referral_tester_2@example.com'] } });
        await Transaction.deleteMany({ description: { $regex: /referral_tester/ } });

        // 1. Create Referrer (User A)
        console.log('--- Registering User A (Referrer) ---');
        const reqA = mockReq({ name: 'User A', email: 'referral_tester_1@example.com', password: 'password123' });
        const resA = mockRes();
        await register(reqA, resA);
        const userA = resA.data.result;
        console.log(`User A Points: ${userA.points} (Expected: 0)`);

        // 2. Create Referee (User B) - No code initially
        console.log('--- Registering User B (Referee) ---');
        const reqB = mockReq({ name: 'User B', email: 'referral_tester_2@example.com', password: 'password123' });
        const resB = mockRes();
        await register(reqB, resB);
        const userB = resB.data.result;
        console.log(`User B Points: ${userB.points} (Expected: 0)`);

        // 3. User B redeems User A's code
        console.log(`--- User B Redeeming User A's Code: ${userA.referralCode} ---`);
        const reqRedeem = mockReq({ referralCode: userA.referralCode }, userB._id);
        const resRedeem = mockRes();
        await redeemReferral(reqRedeem, resRedeem);

        console.log('Redeem Status:', resRedeem.statusCode);
        console.log('Redeem Message:', resRedeem.data.message);

        // 4. Verify Points
        const finalA = await User.findById(userA._id);
        const finalB = await User.findById(userB._id);

        console.log(`User A Final Points: ${finalA.points} (Expected: 50)`);
        console.log(`User B Final Points: ${finalB.points} (Expected: 50)`);

        if (finalA.points === 50 && finalB.points === 50) {
            console.log('SUCCESS: Referral redemption worked correctly.');
        } else {
            console.error('FAIL: Points mismatch.');
        }

    } catch (error) {
        console.error('Test Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

runTest();
