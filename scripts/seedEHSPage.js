require('dotenv').config();
const mongoose = require('mongoose');
const EHSPage = require('../models/EHSPage');

const ehsPageData = {
    hero: {
        image: '/image41.jpg',
        title: 'Environment Health & Safety'
    },
    content: {
        title: 'Environment Health & Safety',
        bulletPoints: [
            { text: 'Conduct a thorough hazard identification and risk assessment to proactively address potential risks.' },
            { text: 'Develop and implement a comprehensive work methodology along with a risk mitigation plan to ensure safety at every step.' },
            { text: 'Organize daily toolbox talks for staff and workers to foster awareness and promote safe on-site practices.' },
            { text: 'Ensure 100% compliance with PPE requirements to safeguard everyone involved in the workplace.' },
            { text: 'Regularly review and update safety protocols to adapt to changing work environments and emerging risks.' },
            { text: 'Conduct periodic safety audits and inspections to identify and rectify any gaps in safety measures.' }
        ]
    },
    achievements: {
        title: 'Our Achievement',
        images: ['/image46.jpg', '/image47.jpg', '/image48.jpg']
    },
    teamPhotos: ['/image46.jpg', '/image47.jpg', '/image48.jpg']
};

const seedEHSPage = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        // Check if EHS page data already exists
        const existingPage = await EHSPage.findOne();

        if (existingPage) {
            console.log('⚠ EHS page data already exists. Updating with new data...');

            // Update existing data
            Object.assign(existingPage, ehsPageData);
            await existingPage.save();
            console.log('✓ EHS page data updated successfully');
        } else {
            // Create new EHS page data
            const ehsPage = new EHSPage(ehsPageData);
            await ehsPage.save();
            console.log('✓ EHS page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log('  - Hero section (image + title)');
        console.log('  - Content section (6 bullet points)');
        console.log('  - Achievements section (3 images)');
        console.log('  - Team photos (3 images)');

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding EHS page:', error.message);
        process.exit(1);
    }
};

seedEHSPage();
