require('dotenv').config();
const mongoose = require('mongoose');
const ServicePage = require('../models/ServicePage');

const servicePageData = {
    services: [
        {
            title: 'FGD (Flue Gas Desulfurization)',
            desc: 'Proficient in the installation and commissioning of FGD systems for emission control.',
            image: '/image10.jpg',
        },
        {
            title: 'Fabrication and Erection Structure',
            desc: 'Specializing in precision fabrication and on-site erection of structural steel for diverse applications.',
            image: '/image11.jpg',
        },
        {
            title: 'Piping Work (NIBR, IBR, FRP)',
            desc: 'Skilled in executing high-quality NIBR, IBR, and FRP piping systems with full regulatory compliance.',
            image: '/image12.jpg',
        },
        {
            title: 'Pipe Rack Structure',
            desc: 'Expert in designing, fabricating, and erecting robust pipe rack structures for industrial projects.',
            image: '/image13.jpg',
        },
        {
            title: 'STG Turbine',
            desc: 'Experienced in installation, alignment, and commissioning of Steam Turbine Generators (STG).',
            image: '/image14.jpg',
        },
        {
            title: 'Solar',
            desc: 'Delivering turnkey solar power solutions from panel installation to grid integration.',
            image: '/image15.jpg',
        },
        {
            title: 'Electrical Work with Commissioning',
            desc: 'Comprehensive electrical system execution including wiring, panel setup, and commissioning.',
            image: '/image16.png',
        }
    ],
    cta: {
        title: 'So, What are You Waiting For? Let\'s Talk About Your Project!',
        description: 'Get in touch with us, share your aspirations, and watch as together we craft a journey where your dreams truly take flight.',
        buttonText: 'START YOUR PROJECT'
    }
};

const seedServicePage = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        const existingPage = await ServicePage.findOne();

        if (existingPage) {
            console.log('⚠ Service page data already exists. Updating with new data...');
            Object.assign(existingPage, servicePageData);
            await existingPage.save();
            console.log('✓ Service page data updated successfully');
        } else {
            const servicePage = new ServicePage(servicePageData);
            await servicePage.save();
            console.log('✓ Service page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log(`  - ${servicePageData.services.length} Services`);
        console.log('  - CTA section');

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding service page:', error.message);
        process.exit(1);
    }
};

seedServicePage();
