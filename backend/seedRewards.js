const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Reward = require('./models/Reward');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

const seedRewards = async () => {
    try {
        await Reward.deleteMany({});

        const rewards = [
            // Digital Goods
            { title: 'Exclusive Wallpaper Pack', description: 'High-res downloadable backgrounds for mobile & desktop.', pointsRequired: 200 },
            { title: 'E-Book: "Mastering Productivity"', description: 'Best-selling guide to getting more done in less time.', pointsRequired: 1500 },
            { title: '1 Month Premium Subscription', description: 'Unlock all premium features for 30 days.', pointsRequired: 2500 },

            // Physical Swag
            { title: 'Branded Sticker Pack', description: 'Set of 5 premium vinyl stickers.', pointsRequired: 500 },
            { title: '"Loyalty Squad" T-Shirt', description: 'Limited edition cotton tee. Size selection after redemption.', pointsRequired: 3000 },

            // Gift Cards & Vouchers
            { title: '$5 Coffee Voucher', description: 'Code valid at major coffee chains.', pointsRequired: 800 },
            { title: '$20 Amazon Gift Card', description: 'Digital code sent to your email instantly.', pointsRequired: 3500 },

            // High Value / Experiential
            { title: 'Noise Cancelling Headphones', description: 'Premium wireless over-ear headphones.', pointsRequired: 12000 },
            { title: 'VIP Concert Experience', description: 'All-access pass to upcoming local events.', pointsRequired: 20000 },
        ];

        await Reward.insertMany(rewards);
        console.log('Rewards seeded successfully');
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedRewards();
