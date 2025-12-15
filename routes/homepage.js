const express = require('express');
const router = express.Router();
const HomePage = require('../models/HomePage');
const authMiddleware = require('../middleware/auth');
const connectDB = require('../config/db');

// @route   GET /api/homepage
// @desc    Get home page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        // Ensure database connection in serverless environment
        await connectDB();
        
        let homePage = await HomePage.findOne();

        if (!homePage) {
            return res.status(404).json({
                success: false,
                message: 'Home page data not found. Please run the seed script.'
            });
        }

        res.json({
            success: true,
            data: homePage
        });
    } catch (error) {
        console.error('Error fetching home page:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching home page data'
        });
    }
});

// @route   PUT /api/homepage
// @desc    Update home page data
// @access  Private (Admin only)
router.put('/', authMiddleware, async (req, res) => {
    try {
        // Ensure database connection in serverless environment
        await connectDB();
        
        let homePage = await HomePage.findOne();

        if (!homePage) {
            return res.status(404).json({
                success: false,
                message: 'Home page data not found'
            });
        }

        // Update fields
        const updateData = req.body;

        // Merge updates with existing data
        if (updateData.hero) {
            homePage.hero = { ...homePage.hero, ...updateData.hero };
        }
        if (updateData.clientLogos) {
            homePage.clientLogos = updateData.clientLogos;
        }
        if (updateData.stats) {
            homePage.stats = updateData.stats;
        }
        if (updateData.features) {
            homePage.features = { ...homePage.features, ...updateData.features };
        }
        if (updateData.companyInfo) {
            homePage.companyInfo = { ...homePage.companyInfo, ...updateData.companyInfo };
        }
        if (updateData.cta) {
            homePage.cta = { ...homePage.cta, ...updateData.cta };
        }

        await homePage.save();

        res.json({
            success: true,
            message: 'Home page updated successfully',
            data: homePage
        });
    } catch (error) {
        console.error('Error updating home page:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating home page data'
        });
    }
});

// @route   POST /api/homepage
// @desc    Create home page data (for initial setup)
// @access  Private (Admin only)
router.post('/', authMiddleware, async (req, res) => {
    try {
        // Ensure database connection in serverless environment
        await connectDB();
        
        const existingPage = await HomePage.findOne();

        if (existingPage) {
            return res.status(400).json({
                success: false,
                message: 'Home page data already exists. Use PUT to update.'
            });
        }

        const homePage = new HomePage(req.body);
        await homePage.save();

        res.status(201).json({
            success: true,
            message: 'Home page created successfully',
            data: homePage
        });
    } catch (error) {
        console.error('Error creating home page:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while creating home page data'
        });
    }
});

module.exports = router;
