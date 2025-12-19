const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function checkUserSchema() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB\n');

        // Find the user who's trying to redeem
        const users = await User.find({}).limit(5);

        console.log('=== CHECKING USER DOCUMENTS ===\n');

        users.forEach((user, idx) => {
            console.log(`${idx + 1}. ${user.name} (${user.email})`);
            console.log(`   Has redeemedRewards field: ${user.redeemedRewards !== undefined}`);
            console.log(`   redeemedRewards type: ${typeof user.redeemedRewards}`);
            console.log(`   redeemedRewards value: ${JSON.stringify(user.redeemedRewards)}`);
            console.log('');
        });

        // Try to add redeemedRewards to a user if it doesn't exist
        const testUser = await User.findOne({ email: 'testuser1@example.com' });

        console.log('\n=== TEST USER DETAILS ===');
        console.log(`Name: ${testUser.name}`);
        console.log(`Email: ${testUser.email}`);
        console.log(`Has redeemedRewards: ${testUser.redeemedRewards !== undefined}`);
        console.log(`redeemedRewards: ${JSON.stringify(testUser.redeemedRewards)}`);

        if (!testUser.redeemedRewards) {
            console.log('\n⚠️  User is missing redeemedRewards field!');
            console.log('Initializing redeemedRewards array...');
            testUser.redeemedRewards = [];
            await testUser.save();
            console.log('✅ redeemedRewards field added');
        } else {
            console.log(`\n✅ User has redeemedRewards field with ${testUser.redeemedRewards.length} items`);
        }

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error:', error);
        process.exit(1);
    }
}

checkUserSchema();
