const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function givePointsToTestUser() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Find test user
        const user = await User.findOne({ email: 'testuser1@example.com' });

        console.log('\nUser before:');
        console.log(`Name: ${user.name}`);
        console.log(`Points: ${user.points}`);
        console.log(`Total Earned: ${user.totalEarned}`);
        console.log(`Tier: ${user.tier}`);

        // Give 1000 points
        user.points += 1000;
        user.totalEarned += 1000;

        // Recalculate tier
        if (user.totalEarned >= 1000) user.tier = 'Gold';
        else if (user.totalEarned >= 500) user.tier = 'Silver';
        else user.tier = 'Bronze';

        await user.save();

        console.log('\nUser after adding 1000 points:');
        console.log(`Points: ${user.points}`);
        console.log(`Total Earned: ${user.totalEarned}`);
        console.log(`Tier: ${user.tier}`);
        console.log('\n✅ Points added successfully!');

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
}

givePointsToTestUser();
