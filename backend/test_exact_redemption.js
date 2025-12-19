const mongoose = require('mongoose');
const User = require('./models/User');
const Reward = require('./models/Reward');
const Transaction = require('./models/Transaction');
require('dotenv').config();

async function testActualRedemption() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB\n');

        // Get the exact user and reward from the error
        const userId = '69435bf2f4e2c38e800fd9ae'; // Test User 1 from logs
        const rewardId = '69429af6b19c3118e06dabcc'; // $5 Coffee Voucher from error

        console.log('=== SIMULATING EXACT REDEMPTION ===\n');

        const reward = await Reward.findById(rewardId);
        console.log(`Reward: ${reward.title}`);
        console.log(`Points Required: ${reward.pointsRequired}\n`);

        const user = await User.findById(userId);
        console.log(`User: ${user.name}`);
        console.log(`Points: ${user.points}`);
        console.log(`Has redeemedRewards: ${user.redeemedRewards !== undefined}`);
        console.log(`redeemedRewards length: ${user.redeemedRewards ? user.redeemedRewards.length : 'N/A'}\n`);

        // Check if user has enough points
        if (user.points < reward.pointsRequired) {
            console.log(`❌ Insufficient points: ${user.points} < ${reward.pointsRequired}`);
            console.log('This should return 400, not 500');
            process.exit(0);
        }

        console.log('✅ User has enough points, proceeding with redemption...\n');

        // Deduct points
        user.points -= reward.pointsRequired;

        // Recalculate tier
        if (user.totalEarned >= 1000) user.tier = 'Gold';
        else if (user.totalEarned >= 500) user.tier = 'Silver';
        else user.tier = 'Bronze';

        // Generate delivery code
        const deliveryCode = `${reward.title.substring(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

        console.log(`Generated delivery code: ${deliveryCode}\n`);

        // Add to redeemed rewards
        console.log('Adding to redeemedRewards array...');
        user.redeemedRewards.push({
            rewardId: reward._id,
            rewardTitle: reward.title,
            rewardDescription: reward.description,
            pointsSpent: reward.pointsRequired,
            redeemedAt: new Date(),
            status: 'pending',
            deliveryCode: deliveryCode,
            trackingInfo: null
        });

        console.log('Saving user...');
        await user.save();
        console.log('✅ User saved\n');

        console.log('Creating transaction...');
        await Transaction.create({
            userId: user._id,
            type: 'REDEEM',
            points: -reward.pointsRequired,
            description: `Redeemed: ${reward.title}`,
        });
        console.log('✅ Transaction created\n');

        console.log('=== REDEMPTION SUCCESSFUL ===');
        console.log(`New points: ${user.points}`);
        console.log(`Tier: ${user.tier}`);
        console.log(`Total redeemed rewards: ${user.redeemedRewards.length}`);

        process.exit(0);
    } catch (error) {
        console.error('\n❌ ERROR CAUGHT:');
        console.error('Message:', error.message);
        console.error('Stack:', error.stack);
        process.exit(1);
    }
}

testActualRedemption();
