const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const createTestUsers = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Check if users already exist
        const existingUsers = await User.find({});
        console.log(`\nFound ${existingUsers.length} existing users`);

        // Create admin user if doesn't exist
        const adminEmail = 'admin@example.com';
        let admin = await User.findOne({ email: adminEmail });

        if (!admin) {
            const hashedPassword = await bcrypt.hash('admin123', 12);
            admin = await User.create({
                name: 'Admin User',
                email: adminEmail,
                password: hashedPassword,
                role: 'admin',
                points: 0,
                totalEarned: 0,
                tier: 'Bronze'
            });
            console.log('✓ Created admin user:', adminEmail);
        } else {
            console.log('✓ Admin user already exists:', adminEmail);
        }

        // Create test users
        const testUsers = [
            { name: 'Test User 1', email: 'testuser1@example.com', password: 'test123', role: 'user' },
            { name: 'Test User 2', email: 'testuser2@example.com', password: 'test123', role: 'user' },
            { name: 'Test Merchant', email: 'testmerchant@example.com', password: 'test123', role: 'merchant' },
        ];

        for (const userData of testUsers) {
            const existing = await User.findOne({ email: userData.email });
            if (!existing) {
                const hashedPassword = await bcrypt.hash(userData.password, 12);
                await User.create({
                    ...userData,
                    password: hashedPassword,
                    points: Math.floor(Math.random() * 500),
                    totalEarned: Math.floor(Math.random() * 1000),
                    tier: 'Bronze'
                });
                console.log(`✓ Created ${userData.role}:`, userData.email);
            } else {
                console.log(`✓ ${userData.role} already exists:`, userData.email);
            }
        }

        // Display all users
        const allUsers = await User.find({}).select('-password');
        console.log('\n=== All Users in Database ===');
        allUsers.forEach(user => {
            console.log(`- ${user.name} (${user.email}) - Role: ${user.role}, Points: ${user.points}, Banned: ${user.banned}`);
        });

        console.log('\n✓ Test users setup complete!');
        console.log('\nLogin credentials:');
        console.log('Admin: admin@example.com / admin123');
        console.log('User 1: testuser1@example.com / test123');
        console.log('User 2: testuser2@example.com / test123');
        console.log('Merchant: testmerchant@example.com / test123');

        process.exit(0);
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

createTestUsers();
