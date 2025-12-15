require('dotenv').config();
const mongoose = require('mongoose');
const CertificatePage = require('../models/CertificatePage');

const certificatePageData = {
    hero: {
        title: 'Certificates & Recognition',
        subtitle: 'Our Achievements and Certifications'
    },
    certificates: [
        {
            image: '/image59.jpg',
            title: 'ISO 9001:2015 Certification',
            description: 'Quality Management System Certification demonstrating our commitment to maintaining the highest standards in our operations and services.',
            issuedBy: 'International Organization for Standardization',
            issuedDate: '2020'
        },
        {
            image: '/image59.jpg',
            title: 'Safety Excellence Award',
            description: 'Recognized for outstanding safety practices and maintaining zero-accident record across all our project sites.',
            issuedBy: 'National Safety Council',
            issuedDate: '2022'
        },
        {
            image: '/image59.jpg',
            title: 'Green Building Certification',
            description: 'Awarded for implementing sustainable and environmentally friendly practices in construction projects.',
            issuedBy: 'Indian Green Building Council',
            issuedDate: '2021'
        }
    ]
};

const seedCertificatePage = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        // Check if certificate page data already exists
        const existingPage = await CertificatePage.findOne();

        if (existingPage) {
            console.log('⚠ Certificate page data already exists. Updating with new data...');

            // Update existing data
            Object.assign(existingPage, certificatePageData);
            await existingPage.save();
            console.log('✓ Certificate page data updated successfully');
        } else {
            // Create new certificate page data
            const certificatePage = new CertificatePage(certificatePageData);
            await certificatePage.save();
            console.log('✓ Certificate page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log('  - Hero section');
        console.log(`  - ${certificatePageData.certificates.length} certificates`);

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding certificate page:', error.message);
        process.exit(1);
    }
};

seedCertificatePage();
