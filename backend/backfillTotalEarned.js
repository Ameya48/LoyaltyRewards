const mongoose = require('mongoose');
const User = require('./models/User');
const Transaction = require('./models/Transaction');
const dotenv = require('dotenv');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('MongoDB connected for migration...');
        runMigration();
    })
    .catch(err => console.error(err));

const runMigration = async () => {
    try {
        const users = await User.find({});
        console.log(`Found ${users.length} users. Calculating lifetime points...`);

        for (const user of users) {
            // Find all EARN transactions
            const earnTx = await Transaction.find({ userId: user._id, type: 'EARN' });

            // Sum points
            const totalEarned = earnTx.reduce((acc, tx) => acc + tx.points, 0);

            // Update user
            // If user has points but no transactions (e.g. from seed or register without tx), 
            // fallback to current points as baseline if totalEarned is 0?
            // Safer: totalEarned = Math.max(user.points, totalEarned); 
            // But let's stick to transaction truth. If tx missing, that's a data issue.
            // Exception: Initial registration points might not have a TX in very old versions? 
            // No, we always created TX. but wait, seeded users might not have TX.

            let finalTotal = totalEarned;
            if (finalTotal < user.points) {
                console.log(`User ${user.email} has more current points (${user.points}) than earn history (${totalEarned}). Using current points.`);
                finalTotal = user.points;
            }

            user.totalEarned = finalTotal;
            await user.save();
            console.log(`Updated ${user.email}: Total Earned = ${finalTotal}`);
        }

        console.log('Migration complete.');
        process.exit();
    } catch (error) {
        console.error('Migration failed:', error);
        process.exit(1);
    }
};
