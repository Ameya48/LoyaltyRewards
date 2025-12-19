const mongoose = require('mongoose');
const User = require('./models/User');
const Reward = require('./models/Reward');
const Transaction = require('./models/Transaction');
require('dotenv').config();

async function testRedemption() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Find a test user with enough points
        const user = await User.findOne({ email: 'testuser1@example.com' });
        console.log('\nUser before redemption:');
        console.log(`Name: ${user.name}`);
        console.log(`Points: ${user.points}`);
        console.log(`Total Earned: ${user.totalEarned}`);
        console.log(`Tier: ${user.tier}`);

        // Find the coffee voucher reward
        const reward = await Reward.findById('69429af6b19c3118e06dabcc');
        console.log('\nReward to redeem:');
        console.log(`Title: ${reward.title}`);
        console.log(`Points Required: ${reward.pointsRequired}`);

        // Check if user has enough points
        if (user.points < reward.pointsRequired) {
            console.log(`\n❌ ERROR: User has ${user.points} points but needs ${reward.pointsRequired}`);
            process.exit(1);
        }

        // Simulate redemption
        const session = await mongoose.startSession();
        session.startTransaction();

        try {
            user.points -= reward.pointsRequired;

            // Recalculate tier based on totalEarned
            if (user.totalEarned >= 1000) user.tier = 'Gold';
            else if (user.totalEarned >= 500) user.tier = 'Silver';
            else user.tier = 'Bronze';

            await user.save({ session });

            // Record transaction
            await Transaction.create([{
                userId: user._id,
                type: 'REDEEM',
                points: -reward.pointsRequired,
                description: `Redeemed: ${reward.title}`,
            }], { session });

            await session.commitTransaction();
            session.endSession();

            console.log('\n✅ Redemption successful!');
            console.log('\nUser after redemption:');
            console.log(`Points: ${user.points}`);
            console.log(`Tier: ${user.tier}`);

        } catch (error) {
            await session.abortTransaction();
            session.endSession();
            throw error;
        }

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error during redemption:', error);
        process.exit(1);
    }
}

testRedemption();
