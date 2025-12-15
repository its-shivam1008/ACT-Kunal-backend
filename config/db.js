require('dotenv').config();
const mongoose = require('mongoose');

// MongoDB Connection with caching for serverless
let cachedConnection = null;

const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || process.env.MONGO_URL || process.env.MONGO_URLI;

        if (!mongoURI) {
            console.error('✗ MONGODB_URI, MONGO_URL, or MONGO_URLI environment variable is not defined');
            throw new Error('Database connection string is missing');
        }

        // If already connected, return immediately
        if (mongoose.connection.readyState === 1) {
            console.log('✓ Using existing MongoDB connection');
            return mongoose.connection;
        }

        // If connection is in progress, wait for it
        if (cachedConnection) {
            console.log('✓ Waiting for pending MongoDB connection');
            return cachedConnection;
        }

        // Create new connection
        console.log('→ Establishing new MongoDB connection...');
        cachedConnection = mongoose.connect(mongoURI, {
            dbName: process.env.DB_NAME || 'kunalDb',
            serverSelectionTimeoutMS: 10000,
            socketTimeoutMS: 45000,
        });

        await cachedConnection;
        console.log('✓ MongoDB connected successfully');
        return mongoose.connection;
    } catch (error) {
        console.error('✗ MongoDB connection error:', error.message);
        cachedConnection = null; // Reset cache on error
        throw error;
    }
};

module.exports = connectDB;
