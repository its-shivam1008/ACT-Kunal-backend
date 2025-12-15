require('dotenv').config();
const mongoose = require('mongoose');
const HomePage = require('../models/HomePage');

const homePageData = {
    hero: {
        title: 'START THE ENGINE AND WE WILL DO THE REST',
        subtitle: 'Optimize industrial performance with cutting-edge technology.',
        buttonText: 'CHECK ON PROJECTS',
        backgroundImage: '/image49.jpg'
    },

    clientLogos: [
        { image: '/image3.png', alt: 'Company Logo 1' },
        { image: '/image4.png', alt: 'Company Logo 2' },
        { image: '/image5.png', alt: 'Company Logo 3' },
        { image: '/image6.png', alt: 'Company Logo 4' },
        { image: '/image7.png', alt: 'Company Logo 5' }
    ],

    stats: [
        { value: '100%', label: 'Satisfied Clients' },
        { value: '2,000+', label: 'Workforce on projects' },
        { value: '70+', label: 'Projects Completed' }
    ],

    features: {
        title: 'We built an environment that you can work easily.',
        subtitle: 'KNOW MORE ABOUT US',
        linkText: 'KNOW MORE ABOUT US →',
        cards: [
            {
                title: 'Build With Confidence',
                description: 'Our skilled team crafts top-tier, secure designs with state-of-the-art tech. We\'re committed to meticulous attention from concept to completion, whether it\'s intricate machinery or a basic device. Rely on our expertise for dependable project execution, ensuring your trust in our capable hands.'
            },
            {
                title: 'Total Transparency',
                description: 'Transparency is key for trust in collaborations. We prioritize clear communication, offering updates and sharing challenges. We welcome feedback, fostering open dialogue to enhance mutual understanding and achieve our goals with clients and colleagues.'
            },
            {
                title: 'Detailed Projects',
                description: 'We\'ve recently completed thrilling projects and seek more opportunities. Proud of our work, we\'re eager for new ventures. If you require expertise, reach out for project discussions. We\'re ready to assist and explore how we can contribute to your needs.'
            }
        ]
    },

    companyInfo: {
        logo: '/logo.jpeg',
        brandName: 'KUNAL™',
        companyName: 'Kunal Global Fabtech Pvt. Ltd.',
        description: 'KGFLPL, led by Mr. Sanjay Singh & Mr. Mahendra Singh, excels in technical and financial administration. We have specialization in mechanical installation and commissioning for the various refinery and power projects to the development of a new India.',
        buttonText: 'ABOUT US',
        image: '/image40.jpg'
    },

    cta: {
        title: 'So, What are You Waiting For? Let\'s Talk About Your Project!',
        description: 'Get in touch with us, share your aspirations, and watch as together we craft a journey where your dreams truly take flight.',
        buttonText: 'START YOUR PROJECT'
    }
};

const seedHomePage = async () => {
    try {
        // Connect to MongoDB
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        // Check if home page data already exists
        const existingPage = await HomePage.findOne();

        if (existingPage) {
            console.log('⚠ Home page data already exists. Updating with new data...');

            // Update existing data
            Object.assign(existingPage, homePageData);
            await existingPage.save();
            console.log('✓ Home page data updated successfully');
        } else {
            // Create new home page data
            const homePage = new HomePage(homePageData);
            await homePage.save();
            console.log('✓ Home page data created successfully');
        }

        console.log('\n📊 Seeded Data Summary:');
        console.log('  - Hero section');
        console.log('  - 5 Client logos');
        console.log('  - 3 Stats cards');
        console.log('  - 3 Feature cards');
        console.log('  - Company info section');
        console.log('  - CTA section');

        await mongoose.connection.close();
        console.log('\n✓ Database connection closed');
    } catch (error) {
        console.error('✗ Error seeding home page:', error.message);
        process.exit(1);
    }
};

seedHomePage();
