require('dotenv').config();
const mongoose = require('mongoose');
const AboutPage = require('../models/AboutPage');

const checkData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('Connected to MongoDB');

        const data = await AboutPage.findOne();
        console.log('About Page Data:', JSON.stringify(data, null, 2));

        await mongoose.connection.close();
    } catch (error) {
        console.error('Error:', error);
    }
};

checkData();
