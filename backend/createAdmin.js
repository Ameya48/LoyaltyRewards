const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config();

/**
 * Script to create an admin user
 * Usage: node createAdmin.js
 */

const createAdmin = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        // Admin details - CHANGE THESE!
        const adminData = {
            name: 'Admin User',
            email: 'admin@example.com',
            password: 'admin123', // Change this to a secure password
            role: 'admin',
            points: 0,
            totalEarned: 0,
            tier: 'Bronze',
            referralCode: 'ADMIN001',
            banned: false,
        };

        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: adminData.email });
        if (existingAdmin) {
            console.log('Admin user already exists with email:', adminData.email);

            // Optionally update to admin role if not already
            if (existingAdmin.role !== 'admin') {
                existingAdmin.role = 'admin';
                await existingAdmin.save();
                console.log('Updated existing user to admin role');
            }

            process.exit(0);
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(adminData.password, 12);

        // Create admin user
        const admin = await User.create({
            ...adminData,
            password: hashedPassword,
        });

        console.log('✅ Admin user created successfully!');
        console.log('Email:', admin.email);
        console.log('Password:', adminData.password);
        console.log('⚠️  IMPORTANT: Change the password after first login!');

        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
