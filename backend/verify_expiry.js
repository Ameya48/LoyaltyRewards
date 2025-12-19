const mongoose = require('mongoose');
const User = require('./models/User');
const { checkIn } = require('./controllers/gamificationController');
require('dotenv').config();

// Mock Request/Response
const mockReq = (userId) => ({ userId });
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

        // 1. Create/Find Test User
        const email = 'expiry_test@example.com';
        await User.deleteOne({ email });

        const user = await User.create({
            name: 'Expiry Tester',
            email,
            password: 'password',
            points: 1000,
            referralCode: 'EXP_TEST_' + Math.floor(Math.random() * 10000),
            streak: { current: 10, lastLogin: new Date(Date.now() - 35 * 24 * 60 * 60 * 1000) } // 35 days ago
        });
        console.log(`User created. Points: ${user.points}, Last Login: ${user.streak.lastLogin.toISOString()}`);

        // 2. Perform Check-in (Trigger Expiry)
        console.log('--- Triggering Check-in ---');
        const req = mockReq(user._id);
        const res = mockRes();
        await checkIn(req, res);

        // 3. Verify Points Reset
        const finalUser = await User.findById(user._id);
        console.log(`Final Points: ${finalUser.points} (Expected: 0)`); // Should be 0, maybe +10 for today's checkin?
        // Wait, logic says: reset to 0. Then `pointsAwarded` logic runs. 
        // Logic: if diff > 30, reset. Then `checkIn` logic continues.
        // `isOneDayGap` would be false. `isSameDay` false. So it hits `else` (Reset streak).
        // `pointsAwarded` = 10. `user.points += pointsAwarded`.
        // So expected points = 10.

        if (finalUser.points === 10) {
            console.log('SUCCESS: Points expired and reset to initial check-in value (10).');
        } else {
            console.error(`FAIL: Expected 10 points, got ${finalUser.points}`);
        }

    } catch (error) {
        console.error('Test Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

runTest();
