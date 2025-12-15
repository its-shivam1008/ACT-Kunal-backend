require('dotenv').config();
const mongoose = require('mongoose');
const ProjectPage = require('../models/ProjectPage');

const projectPageData = {
    projects: [
        {
            image: '/image50.jpg',
            company: 'SIEMENS LTD.',
            client: 'Rungta Mines Ltd.',
            year: '2024',
            title: '1×40 MW STG Overhauling, Rungta Mines',
            nature: 'Mechanical Erection Works at WFGD',
            progress: 75,
            status: 'running'
        },
        {
            image: '/image51.jpg',
            company: 'JINDAL SAW LTD.',
            client: 'Jindal Saw Ltd.',
            year: '2024',
            title: 'E&C 25.75 MW TG, Jindal Saw Limited, Mundra',
            nature: 'Erection & Commissioning of 31.2 MW STG & its Auxiliaries',
            progress: 90,
            status: 'running'
        },
        {
            image: '/image52.jpg',
            company: 'APOLLO INTERNATIONAL LIMITED',
            client: 'Hindustan Powerprojects Private Ltd.',
            year: '2023',
            title: 'FGD of 2×600 MW Anuppur Thermal Power Plant, Jaithari, Anuppur, Madhya Pradesh.',
            nature: 'Mechanical Erection Works at WFGD',
            progress: 60,
            status: 'running'
        },
        {
            image: '/image53.jpg',
            company: 'SIEMENS LTD.',
            client: 'Shyam Steel Manufacturing Ltd.',
            year: '1970',
            title: '1×21.5 MW Shyam Steel Manufacturing Limited, Jemua Mouza, Mejia',
            nature: 'Replacement of 15 MW to 20 MW STG & its Auxiliaries',
            status: 'completed'
        },
        {
            image: '/image44.jpg',
            company: 'SIEMENS LTD.',
            client: 'Khanna Paper Mill, Amritsar',
            year: '1970',
            title: '1×23.2 MW Khanna Paper Mills, Amritsar, Punjab',
            nature: 'Replacement of 15 MW to 23 MW STG & its Auxiliaries',
            status: 'completed'
        },
        {
            image: '/image45.jpg',
            company: 'SIEMENS LTD.',
            client: 'NSL Sugars Limited, Majalgaon, Maharashtra',
            year: '1970',
            title: '1×31.2 MW STG E&C, Radha Krishna Manufacturing & Industries Pvt. Ltd. – NSL Sugar',
            nature: 'Erection & Commissioning of 31.2 MW STG & its Auxiliaries',
            status: 'completed'
        },
        {
            image: '/proj1.jpg',
            company: 'SIEMENS LTD.',
            client: 'Rungta Mines Ltd.',
            year: '2024',
            title: '1×40 MW STG Overhauling, Rungta Mines 2',
            nature: 'Mechanical Erection Works at WFGD',
            progress: 30,
            status: 'running'
        },
        {
            image: '/proj2.jpg',
            company: 'JINDAL SAW LTD.',
            client: 'Jindal Saw Ltd.',
            year: '2024',
            title: 'E&C 25.75 MW TG, Jindal Saw Limited, Mundra 2',
            nature: 'Erection & Commissioning of 31.2 MW STG & its Auxiliaries',
            progress: 50,
            status: 'running'
        },
        {
            image: '/proj3.jpg',
            company: 'APOLLO INTERNATIONAL LIMITED',
            client: 'Hindustan Powerprojects Private Ltd.',
            year: '2023',
            title: 'FGD of 2×600 MW Anuppur Thermal Power Plant, Jaithari, Anuppur, Madhya Pradesh 2.',
            nature: 'Mechanical Erection Works at WFGD',
            progress: 88,
            status: 'running'
        },
        {
            image: '/proj4.jpg',
            company: 'SIEMENS LTD.',
            client: 'Shyam Steel Manufacturing Ltd.',
            year: '1970',
            title: '1×21.5 MW Shyam Steel Manufacturing Limited, Jemua Mouza, Mejia 2',
            nature: 'Replacement of 15 MW to 20 MW STG & its Auxiliaries',
            status: 'completed'
        },
        {
            image: '/proj5.jpg',
            company: 'SIEMENS LTD.',
            client: 'Khanna Paper Mill, Amritsar',
            year: '1970',
            title: '1×23.2 MW Khanna Paper Mills, Amritsar, Punjab 2',
            nature: 'Replacement of 15 MW to 23 MW STG & its Auxiliaries',
            status: 'completed'
        },
        {
            image: '/proj6.jpg',
            company: 'SIEMENS LTD.',
            client: 'NSL Sugars Limited, Majalgaon, Maharashtra',
            year: '1970',
            title: '1×31.2 MW STG E&C, Radha Krishna Manufacturing & Industries Pvt. Ltd. – NSL Sugar 2',
            nature: 'Erection & Commissioning of 31.2 MW STG & its Auxiliaries',
            status: 'completed'
        }
    ]
};

const seedProjectPage = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        // Delete existing to force update with new structure if needed, or just update
        // Since we are adding fields, just replacing the document is easiest if logic allows,
        // but here it finds one and updates it.
        
        let existingPage = await ProjectPage.findOne();

        if (existingPage) {
            console.log('⚠ Project page data exists. Overwriting projects array...');
            existingPage.projects = projectPageData.projects;
            await existingPage.save();
            console.log('✓ Project page data updated successfully');
        } else {
            const projectPage = new ProjectPage(projectPageData);
            await projectPage.save();
            console.log('✓ Project page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log(`  - ${projectPageData.projects.length} Projects`);

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding project page:', error.message);
        process.exit(1);
    }
};

seedProjectPage();
