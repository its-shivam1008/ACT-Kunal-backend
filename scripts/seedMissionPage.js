require('dotenv').config();
const mongoose = require('mongoose');
const MissionPage = require('../models/MissionPage');

const missionPageData = {
    hero: {
        title: 'OUR VISION & MISSION',
        subtitle: 'Kunal Global Fabtech Pvt. Ltd.',
        backgroundImage: '/image59.jpg'
    },
    vision: {
        title: 'Vision',
        description: 'At Kunal Fabtech, our vision is to emerge as a globally renowned leader in the manufacturing and supply of premium industrial equipment. We aim to set unparalleled benchmarks in quality, innovation, and sustainability. By driving advancements in industrial technology, we aspire to empower businesses to achieve maximum efficiency, productivity, and success. Our vision is deeply rooted in fostering a greener and more sustainable future, ensuring that industrial growth aligns harmoniously with environmental responsibility. We envision a world where industries thrive on cutting-edge solutions designed to simplify processes and enhance outcomes. Through continuous improvement and innovation, Kunal Fabtech seeks to be synonymous with reliability, sustainability, and excellence in the industrial sector.',
        image: '/image8.jpg'
    },
    mission: {
        title: 'Mission',
        description: 'Our mission at Kunal Fabtech is to transform the industrial landscape with high-quality, innovative, and sustainable solutions tailored to meet diverse client needs. We are dedicated to:',
        image: '/image9.jpg',
        listItems: [
            { title: 'Quality Excellence:', description: 'Crafting superior industrial equipment that stands the test of time and performance.' },
            { title: 'Innovative Solutions:', description: 'Harnessing the power of research and technology to develop groundbreaking products.' },
            { title: 'Client-Centricity:', description: 'Offering personalized services and solutions that resonate with the unique challenges of our clients.' },
            { title: 'Eco-Consciousness:', description: 'Advocating for eco-friendly practices in every aspect of our business.' },
            { title: 'Trust and Collaboration:', description: 'Building enduring relationships with our stakeholders through transparency and mutual respect.' }
        ]
    },
    cta: {
        title: 'So, What are You Waiting For? Let\'s Talk About Your Project!',
        description: 'Get in touch with us, share your aspirations, and watch as together we craft a journey where your dreams truly take flight.',
        buttonText: 'START YOUR PROJECT'
    }
};

const seedMissionPage = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        // Check if mission page data already exists
        const existingPage = await MissionPage.findOne();

        if (existingPage) {
            console.log('⚠ Mission page data already exists. Updating with new data...');

            // Update existing data
            Object.assign(existingPage, missionPageData);
            await existingPage.save();
            console.log('✓ Mission page data updated successfully');
        } else {
            // Create new mission page data
            const missionPage = new MissionPage(missionPageData);
            await missionPage.save();
            console.log('✓ Mission page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log('  - Hero section');
        console.log('  - Vision section');
        console.log('  - Mission section');
        console.log('  - CTA section');

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding mission page:', error.message);
        process.exit(1);
    }
};

seedMissionPage();
