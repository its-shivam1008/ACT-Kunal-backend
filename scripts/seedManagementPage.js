require('dotenv').config();
const mongoose = require('mongoose');
const ManagementPage = require('../models/ManagementPage');

const managementPageData = {
    managementTeam: [
        {
            name: 'Mr. Sanjay Singh',
            img: '/Sanjay singj.jpg',
            title: 'Managing Director'
        },
        {
            name: 'Mr. Mahendra Pratap Singh',
            img: '/Mahendra singh.jpg',
            title: 'Director'
        }
    ],
    leadershipTeam: [
        {
            name: 'Mr. Manzar Hussain',
            title: 'Chief Operating Officer',
            img: '/Manzer hussain.jpg'
        },
        {
            name: 'Mr. Vijay Bahadur Jhabbar',
            title: 'General Manager-HRD',
            img: '/Vijay bahadur.jpg'
        },
        {
            name: 'Mr. Ashutosh Shukla',
            title: 'General Manager - Projects',
            img: '/image44.jpeg'
        },
        {
            name: 'Mr. Subhash Kumar',
            title: 'Executive - Planning & Co-ordination',
            img: '/Subhash.jpg'
        },
        {
            name: 'Mr. Shailendra Kr. Sachan',
            title: 'General Manager - Projects',
            img: '/Shailendra sachan.jpg'
        },
        {
            name: 'Mr. Anurag Shukla',
            title: 'Chartered Accountant',
            img: '/Anurag Shukla.jpg'
        }
    ],
    cta: {
        title: 'Be a Part of Kunal Global Fabtech Pvt. Ltd.',
        description: 'Join our dynamic team of professionals and contribute to building the future of industrial excellence. We offer exciting career opportunities for talented individuals who share our vision of innovation and quality.',
        buttonText: 'JOIN OUR TEAM'
    }
};

const seedManagementPage = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        const existingPage = await ManagementPage.findOne();

        if (existingPage) {
            console.log('⚠ Management page data already exists. Updating with new data...');
            Object.assign(existingPage, managementPageData);
            await existingPage.save();
            console.log('✓ Management page data updated successfully');
        } else {
            const managementPage = new ManagementPage(managementPageData);
            await managementPage.save();
            console.log('✓ Management page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log('  - Management Team');
        console.log('  - Leadership Team');
        console.log('  - CTA section');

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding management page:', error.message);
        process.exit(1);
    }
};

seedManagementPage();
