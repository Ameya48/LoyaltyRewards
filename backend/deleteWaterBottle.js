const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Reward = require('./models/Reward');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

const deleteWaterBottle = async () => {
    try {
        const result = await Reward.deleteOne({ title: 'Stainless Steel Water Bottle' });

        if (result.deletedCount > 0) {
            console.log('✅ Water bottle reward deleted successfully');
        } else {
            console.log('ℹ️  Water bottle reward not found in database');
        }

        process.exit();
    } catch (error) {
        console.error('❌ Error deleting water bottle:', error);
        process.exit(1);
    }
};

deleteWaterBottle();
