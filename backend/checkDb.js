const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Transaction = require('./models/Transaction');
const Reward = require('./models/Reward');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB connected');
        checkData();
    })
    .catch(err => console.error(err));

const checkData = async () => {
    try {
        const users = await User.find({});
        console.log(`\n--- Users (${users.length}) ---`);
        users.forEach(u => console.log(`- ${u.name} (${u.email}): ${u.points} points, Tier: ${u.tier}`));

        const transactions = await Transaction.find({});
        console.log(`\n--- Transactions (${transactions.length}) ---`);
        transactions.forEach(t => console.log(`- [${t.type}] ${t.description}: ${t.points} points (User: ${t.userId})`));

        const rewards = await Reward.find({});
        console.log(`\n--- Rewards (${rewards.length}) ---`);
        rewards.forEach(r => console.log(`- ${r.title}: ${r.pointsRequired} points`));

        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};
