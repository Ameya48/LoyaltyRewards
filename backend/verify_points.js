const mongoose = require('mongoose');
const User = require('./models/User'); // Adjust path if needed
const { checkIn } = require('./controllers/gamificationController'); // Adjust path if needed
const { register } = require('./controllers/authController');

require('dotenv').config();

// Mock Request/Response
const mockReq = (body = {}, userId = null) => ({
    body,
    userId,
});

const mockRes = () => {
    const res = {};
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

        // Cleanup previous test runs
        await User.deleteMany({ email: { $in: ['test_referrer@example.com', 'test_referee@example.com'] } });

        // 1. Create Referrer manually to get a code (or register one)
        // Let's us register to be safe
        console.log('--- Registering Referrer ---');
        const reqRef = mockReq({
            name: 'Referrer',
            email: 'test_referrer@example.com',
            password: 'password123'
        });
        const resRef = mockRes();
        await register(reqRef, resRef);
        console.log('Referrer Register Status:', resRef.statusCode);
        const referrer = resRef.data.result;
        const referralCode = referrer.referralCode;
        console.log('Referral Code:', referralCode);

        // 2. Register Referee with Code
        console.log('--- Registering Referee with Code ---');
        const reqUser = mockReq({
            name: 'Referee',
            email: 'test_referee@example.com',
            password: 'password123',
            referralCode: referralCode
        });
        const resUser = mockRes();
        await register(reqUser, resUser);
        console.log('Referee Register Status:', resUser.statusCode);
        const refereeUser = resUser.data.result;

        // Verify Initial Points (Should be 50)
        console.log(`Referee Initial Points: ${refereeUser.points} (Expected: 50)`);
        if (refereeUser.points !== 50) console.error('FAIL: Expected 50 points after registration');

        // 3. User Login / Check-In
        console.log('--- Running Check-In for Referee ---');
        // We need userId for checkIn, which comes from middleware in real app. We mock it.
        const reqCheckIn = mockReq({}, refereeUser._id);
        const resCheckIn = mockRes();

        await checkIn(reqCheckIn, resCheckIn);

        console.log('Check-In Output:', resCheckIn.data);

        // 4. Verify Final Points
        const finalUser = await User.findById(refereeUser._id);
        console.log(`Referee Final Points: ${finalUser.points} (Expected: 60)`); // 50 + 10 checkin

        if (finalUser.points === 60) {
            console.log('SUCCESS: Points persisted correctly (50 -> 60).');
        } else {
            console.error(`FAIL: expected 60, got ${finalUser.points}`);
        }

    } catch (error) {
        console.error('Test Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

runTest();
