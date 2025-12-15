require('dotenv').config();
const mongoose = require('mongoose');
const ResourcesPage = require('../models/ResourcesPage');

const resourcesPageData = {
    items: [
        { name: 'Aluminium Ladder assorted type', type: 'TOOL', quantity: 535, image: '/image17.png' },
        { name: 'Scaffolding Planks', type: 'TOOL', quantity: 18570, image: '/image18.png' },
        { name: 'Scaffolding Vertical & Ledger', type: 'TOOL', quantity: 16313, image: '/image19.png' },
        { name: 'Scaffolding Clamp assorted type', type: 'TOOL', quantity: 113444, image: '/image20.png' },
        { name: 'Scaffolding Pipe', type: 'EQUIPMENT', quantity: 84083, image: '/image21.png' },
        { name: 'Chain Pulley Block 5t - 10t', type: 'TOOL', quantity: 150, image: '/image22.png' },
        { name: 'Dshackle', type: 'TOOL', quantity: 280, image: '/image23.png' },
        { name: 'Wire Rope Sling 52mm & 80mm', type: 'TOOL', quantity: 12, image: '/image24.png' },
        { name: 'Magnetic Base Drill M/c', type: 'TOOL', quantity: 15, image: '/image25.png' },
        { name: 'Hydraulic Press', type: 'TOOL', quantity: 1, image: '/image26.png' },
        { name: 'Plate Bending Machine', type: 'TOOL', quantity: 3, image: '/image27.png' },
        { name: 'Compressor 13 CFM', type: 'TOOL', quantity: 6, image: '/image28.png' },
        { name: 'Auto Beveling Machine', type: 'TOOL', quantity: 1, image: '/image29.png' },
        { name: 'Plasma Cutting Machine', type: 'TOOL', quantity: 7, image: '/image30.png' },
        { name: 'Welding Machine', type: 'TOOL', quantity: 144, image: '/image31.png' },
        { name: 'Power Pack 7.5 HP', type: 'TOOL', quantity: 1, image: '/image32.png' },
        { name: 'Vertical Hydraulic Jack 12t', type: 'TOOL', quantity: 13, image: '/image33.png' },
        { name: 'Power Pack 20 HP', type: 'TOOL', quantity: 2, image: '/image34.png' },
        { name: 'Vertical Hydraulic Jack 25t', type: 'TOOL', quantity: 60, image: '/image35.png' },
        { name: 'Farana F15', type: 'TOOL', quantity: 2, image: '/image36.png' },
        { name: 'FARANA F-20', type: 'TOOL', quantity: 2, image: '/image37.png' },
        { name: 'FARANA F-17', type: 'TOOL', quantity: 3, image: '/image38.png' },
        { name: 'Office Container', type: 'EQUIPMENT', quantity: 12, image: '/image39.png' }
    ],
    cta: {
        title: 'So, What are You Waiting For?\nLet’s Talk About Your Project!',
        subtitle: 'Get in touch with us, share your aspirations, and watch as together we craft a journey where your dreams truly take flight.',
        buttonText: 'START YOUR PROJECT',
        buttonLink: '/contact'
    }
};

const seedResourcesPage = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        const existingPage = await ResourcesPage.findOne();

        if (existingPage) {
            console.log('⚠ Resources page data already exists. Updating with new data...');
            Object.assign(existingPage, resourcesPageData);
            await existingPage.save();
            console.log('✓ Resources page data updated successfully');
        } else {
            const resourcesPage = new ResourcesPage(resourcesPageData);
            await resourcesPage.save();
            console.log('✓ Resources page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log(`  - ${resourcesPageData.items.length} Items`);

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding resources page:', error.message);
        process.exit(1);
    }
};

seedResourcesPage();
