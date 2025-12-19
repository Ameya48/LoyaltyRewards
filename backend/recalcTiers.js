const mongoose = require('mongoose');
const User = require('./models/User');
const dotenv = require('dotenv');

dotenv.config();

const calculateTier = (totalEarned) => {
    if (totalEarned >= 1000) return 'Gold';
    if (totalEarned >= 500) return 'Silver';
    return 'Bronze';
};

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB connected for tier migration...');
        runMigration();
    })
    .catch(err => console.error(err));

const runMigration = async () => {
    try {
        const users = await User.find({});
        console.log(`Found ${users.length} users. Recalculating tiers...`);

        for (const user of users) {
            const newTier = calculateTier(user.totalEarned);
            if (user.tier !== newTier) {
                console.log(`Updating ${user.email}: ${user.tier} -> ${newTier} (Total: ${user.totalEarned})`);
                user.tier = newTier;
                await user.save();
            }
        }

        console.log('Tier migration complete.');
        process.exit();
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
};
