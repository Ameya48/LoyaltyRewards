const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function runInspect() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        const users = await User.find({ email: { $in: ['leader_test_A@example.com', 'tier_test@example.com', 'leader_test_B@example.com', 'atharva@gmail.com'] } });

        console.log('--- Specific Users ---');
        console.log(JSON.stringify(users, null, 2));

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

runInspect();
