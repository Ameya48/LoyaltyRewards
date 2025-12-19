const mongoose = require('mongoose');
const User = require('./models/User');
const Reward = require('./models/Reward');
require('dotenv').config();

async function testRedemptionWithInbox() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB\n');

        // Find test user
        const user = await User.findOne({ email: 'testuser1@example.com' });

        console.log('=== BEFORE REDEMPTION ===');
        console.log(`User: ${user.name}`);
        console.log(`Points: ${user.points}`);
        console.log(`Total Earned: ${user.totalEarned}`);
        console.log(`Tier: ${user.tier}`);
        console.log(`Redeemed Rewards Count: ${user.redeemedRewards.length}\n`);

        // Find a cheap reward to redeem
        const reward = await mongoose.connection.db.collection('rewards')
            .findOne({ pointsRequired: 200 }); // Exclusive Wallpaper Pack

        if (!reward) {
            console.log('No suitable reward found');
            process.exit(1);
        }

        console.log('=== REWARD TO REDEEM ===');
        console.log(`Title: ${reward.title}`);
        console.log(`Points Required: ${reward.pointsRequired}\n`);

        // Check if user has enough points
        if (user.points < reward.pointsRequired) {
            console.log(`❌ Insufficient points. User has ${user.points}, needs ${reward.pointsRequired}`);
            process.exit(1);
        }

        // Simulate redemption
        user.points -= reward.pointsRequired;

        // Recalculate tier
        if (user.totalEarned >= 1000) user.tier = 'Gold';
        else if (user.totalEarned >= 500) user.tier = 'Silver';
        else user.tier = 'Bronze';

        // Generate delivery code
        const deliveryCode = `${reward.title.substring(0, 3).toUpperCase()}-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

        // Add to redeemed rewards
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

        await user.save();

        console.log('=== AFTER REDEMPTION ===');
        console.log(`Points: ${user.points}`);
        console.log(`Tier: ${user.tier}`);
        console.log(`Redeemed Rewards Count: ${user.redeemedRewards.length}`);
        console.log(`\n✅ Redemption successful!`);
        console.log(`\nDelivery Code: ${deliveryCode}`);

        console.log('\n=== REDEEMED REWARDS INBOX ===');
        user.redeemedRewards.forEach((r, idx) => {
            console.log(`\n${idx + 1}. ${r.rewardTitle}`);
            console.log(`   Points Spent: ${r.pointsSpent}`);
            console.log(`   Status: ${r.status}`);
            console.log(`   Delivery Code: ${r.deliveryCode}`);
            console.log(`   Redeemed At: ${r.redeemedAt.toLocaleString()}`);
        });

        process.exit(0);
    } catch (error) {
        console.error('\n❌ Error:', error);
        process.exit(1);
    }
}

testRedemptionWithInbox();
