require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('../models/Admin');

const seedAdmin = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        // Check if admin already exists
        const existingAdmin = await Admin.findOne({ username: 'admin' });

        if (existingAdmin) {
            console.log('⚠ Admin user already exists. Skipping creation.');
            await mongoose.connection.close();
            return;
        }

        // Create admin user
        const admin = new Admin({
            username: 'admin',
            password: 'secret123' // Will be hashed automatically by the pre-save hook
        });

        await admin.save();
        console.log('✓ Admin user created successfully');
        console.log('  Username: admin');
        console.log('  Password: secret123');

        await mongoose.connection.close();
        console.log('✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding admin:', error.message);
        process.exit(1);
    }
};

seedAdmin();
