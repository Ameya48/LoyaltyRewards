const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const bcrypt = require('bcryptjs');

dotenv.config();

mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error(err));

const seedMerchant = async () => {
    try {
        const merchantEmail = 'merchant@example.com';
        const hashedPassword = await bcrypt.hash('merchant123', 10);

        // Update or Insert
        await User.findOneAndUpdate(
            { email: merchantEmail },
            {
                name: 'Merchant Admin',
                email: merchantEmail,
                password: hashedPassword,
                role: 'merchant',
                points: 0,
                tier: 'Gold' // Admin perks :)
            },
            { upsert: true, new: true }
        );

        console.log(`Merchant seeded: ${merchantEmail} / merchant123`);
        process.exit();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
};

seedMerchant();
