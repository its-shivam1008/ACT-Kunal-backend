const mongoose = require('mongoose');
const cloudinary = require('../config/cloudinary');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Import Models
const HomePage = require('../models/HomePage');
const AboutPage = require('../models/AboutPage');
const MissionPage = require('../models/MissionPage');
const ManagementPage = require('../models/ManagementPage');
const GalleryPage = require('../models/GalleryPage');
const ServicePage = require('../models/ServicePage');
const ProjectPage = require('../models/ProjectPage');
const ResourcesPage = require('../models/ResourcesPage');

const PUBLIC_DIR = path.join(__dirname, '../../frontend/public');

const uploadImage = async (localPath) => {
    if (!localPath || !localPath.startsWith('/')) return localPath; // Already remote or invalid

    // Check if it's already a cloudinary URL (basic check)
    if (localPath.includes('cloudinary.com')) return localPath;

    const filePath = path.join(PUBLIC_DIR, localPath);

    if (!fs.existsSync(filePath)) {
        console.warn(`⚠ File not found: ${filePath}`);
        return localPath;
    }

    try {
        console.log(`Uploading: ${localPath}`);
        const result = await cloudinary.uploader.upload(filePath, {
            folder: 'construction-cms/migrated',
            use_filename: true,
            unique_filename: false
        });
        console.log(`✓ Uploaded: ${result.secure_url}`);
        return result.secure_url;
    } catch (error) {
        console.error(`✗ Failed to upload ${localPath}:`, error.message);
        return localPath;
    }
};

const migrateImages = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: process.env.DB_NAME || 'kunalDb'
        });
        console.log('✓ Connected to MongoDB');

        // 1. Home Page
        const homePage = await HomePage.findOne();
        if (homePage) {
            console.log('\nProcessing Home Page...');
            if (homePage.hero && homePage.hero.backgroundImage) {
                homePage.hero.backgroundImage = await uploadImage(homePage.hero.backgroundImage);
            }
            if (homePage.features && homePage.features.length > 0) {
                for (let feature of homePage.features) {
                    feature.image = await uploadImage(feature.image);
                }
            }
            await homePage.save();
        }

        // 2. About Page
        const aboutPage = await AboutPage.findOne();
        if (aboutPage) {
            console.log('\nProcessing About Page...');
            if (aboutPage.hero && aboutPage.hero.image) {
                aboutPage.hero.image = await uploadImage(aboutPage.hero.image);
            }
            if (aboutPage.story && aboutPage.story.image) {
                aboutPage.story.image = await uploadImage(aboutPage.story.image);
            }
            if (aboutPage.team && aboutPage.team.members && aboutPage.team.members.length > 0) {
                for (let member of aboutPage.team.members) {
                    member.image = await uploadImage(member.image);
                }
            }
            await aboutPage.save();
        }

        // 3. Mission Page
        const missionPage = await MissionPage.findOne();
        if (missionPage) {
            console.log('\nProcessing Mission Page...');
            if (missionPage.hero && missionPage.hero.image) {
                missionPage.hero.image = await uploadImage(missionPage.hero.image);
            }
            if (missionPage.vision && missionPage.vision.image) {
                missionPage.vision.image = await uploadImage(missionPage.vision.image);
            }
            if (missionPage.mission && missionPage.mission.image) {
                missionPage.mission.image = await uploadImage(missionPage.mission.image);
            }
            if (missionPage.values && missionPage.values.length > 0) {
                for (let value of missionPage.values) {
                    value.icon = await uploadImage(value.icon);
                }
            }
            await missionPage.save();
        }

        // 4. Management Page
        const managementPage = await ManagementPage.findOne();
        if (managementPage) {
            console.log('\nProcessing Management Page...');
            if (managementPage.hero && managementPage.hero.image) {
                managementPage.hero.image = await uploadImage(managementPage.hero.image);
            }
            if (managementPage.director && managementPage.director.image) {
                managementPage.director.image = await uploadImage(managementPage.director.image);
            }
            if (managementPage.leaders && managementPage.leaders.length > 0) {
                for (let leader of managementPage.leaders) {
                    leader.image = await uploadImage(leader.image);
                }
            }
            await managementPage.save();
        }

        // 5. Gallery Page
        const galleryPage = await GalleryPage.findOne();
        if (galleryPage) {
            console.log('\nProcessing Gallery Page...');
            if (galleryPage.hero && galleryPage.hero.image) {
                galleryPage.hero.image = await uploadImage(galleryPage.hero.image);
            }
            if (galleryPage.images && galleryPage.images.length > 0) {
                for (let img of galleryPage.images) {
                    img.url = await uploadImage(img.url);
                }
            }
            await galleryPage.save();
        }

        // 6. Service Page
        const servicePage = await ServicePage.findOne();
        if (servicePage) {
            console.log('\nProcessing Service Page...');
            if (servicePage.hero && servicePage.hero.image) {
                servicePage.hero.image = await uploadImage(servicePage.hero.image);
            }
            if (servicePage.services && servicePage.services.length > 0) {
                for (let service of servicePage.services) {
                    service.image = await uploadImage(service.image);
                }
            }
            await servicePage.save();
        }

        // 7. Project Page
        const projectPage = await ProjectPage.findOne();
        if (projectPage) {
            console.log('\nProcessing Project Page...');
            if (projectPage.projects && projectPage.projects.length > 0) {
                for (let project of projectPage.projects) {
                    project.image = await uploadImage(project.image);
                }
            }
            await projectPage.save();
        }

        // 8. Resources Page
        const resourcesPage = await ResourcesPage.findOne();
        if (resourcesPage) {
            console.log('\nProcessing Resources Page...');
            if (resourcesPage.items && resourcesPage.items.length > 0) {
                for (let item of resourcesPage.items) {
                    item.image = await uploadImage(item.image);
                }
            }
            await resourcesPage.save();
        }

        console.log('\n✓ Migration completed successfully');
        process.exit(0);

    } catch (error) {
        console.error('✗ Migration failed:', error);
        process.exit(1);
    }
};

migrateImages();
