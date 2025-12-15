require('dotenv').config();
const mongoose = require('mongoose');
const GalleryPage = require('../models/GalleryPage');

const galleryPageData = {
    images: [
        '/image49.jpg',
        '/image50.jpg',
        '/image51.jpg',
        '/image52.jpg',
        '/image53.jpg',
        '/image54.jpg',
        '/image56.jpg',
        '/image55.jpg',
        '/image57.png',
        '/image58.png'
    ]
};

const seedGalleryPage = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        const existingPage = await GalleryPage.findOne();

        if (existingPage) {
            console.log('⚠ Gallery page data already exists. Updating with new data...');
            Object.assign(existingPage, galleryPageData);
            await existingPage.save();
            console.log('✓ Gallery page data updated successfully');
        } else {
            const galleryPage = new GalleryPage(galleryPageData);
            await galleryPage.save();
            console.log('✓ Gallery page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log(`  - ${galleryPageData.images.length} Gallery Images`);

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding gallery page:', error.message);
        process.exit(1);
    }
};

seedGalleryPage();
