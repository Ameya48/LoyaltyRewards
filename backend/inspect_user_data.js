const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function runInspect() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to DB');

        const emails = ['leader_test_A@example.com', 'tier_test@example.com', 'leader_test_B@example.com'];
        // Also try to find "Atharva" by name since we don't know the email for sure, or check all.
        // Let's just dump top 5 sorted by totalEarned to see what the API sees.

        const users = await User.find({})
            .sort({ totalEarned: -1 })
            .limit(10)
            .select('name email points totalEarned tier');

        console.log('--- Top 10 by TotalEarned ---');
        console.log(JSON.stringify(users, null, 2));

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
    }
}

runInspect();
