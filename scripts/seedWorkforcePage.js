require('dotenv').config();
const mongoose = require('mongoose');
const WorkforcePage = require('../models/WorkforcePage');

const workforcePageData = {
    indirect: {
        title: 'Indirect Workforce',
        description: 'The indirect workforce plays a vital support role in ensuring smooth operations by managing resources, logistics, planning, and compliance. They oversee supply chain logistics, maintain inventory levels, and plan production schedules to optimize workflow and resource utilization.',
        count: '154+',
        subtitle: 'TILL DATE'
    },
    direct: {
        title: 'Direct Workforce',
        description: 'The direct workforce forms the backbone of any operation, executing hands-on tasks essential for production and service delivery. They are responsible for operating machinery, tools, and equipment safely while adhering to standard operating procedures.',
        count: '2,250+',
        subtitle: 'TILL DATE'
    },
    cta: {
        title: 'So, What are You Waiting For?\nLet’s Talk About Your Project!',
        subtitle: 'Get in touch with us, share your aspirations, and watch as together we craft a journey where your dreams truly take flight.',
        buttonText: 'START YOUR PROJECT',
        buttonLink: '/contact'
    }
};

const seedWorkforcePage = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        const existingPage = await WorkforcePage.findOne();

        if (existingPage) {
            console.log('⚠ Workforce page data already exists. Updating with new data...');
            Object.assign(existingPage, workforcePageData);
            await existingPage.save();
            console.log('✓ Workforce page data updated successfully');
        } else {
            const workforcePage = new WorkforcePage(workforcePageData);
            await workforcePage.save();
            console.log('✓ Workforce page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log('  - Indirect Workforce');
        console.log('  - Direct Workforce');

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding workforce page:', error.message);
        process.exit(1);
    }
};

seedWorkforcePage();
