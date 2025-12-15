const express = require('express');
const router = express.Router();
const AboutPage = require('../models/AboutPage');
const auth = require('../middleware/auth');

// @route   GET /api/aboutpage
// @desc    Get about page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const aboutPage = await AboutPage.findOne();
        if (!aboutPage) {
            return res.status(404).json({ message: 'About page data not found' });
        }
        res.json(aboutPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/aboutpage
// @desc    Update about page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let aboutPage = await AboutPage.findOne();

        if (!aboutPage) {
            // If no data exists, create it
            aboutPage = new AboutPage(req.body);
            await aboutPage.save();
            return res.json(aboutPage);
        }

        // Update existing data
        // We use $set to update only the fields provided in the request
        // This allows partial updates of nested objects
        const updateData = req.body;

        // Handle nested updates properly
        Object.keys(updateData).forEach(key => {
            aboutPage[key] = updateData[key];
        });

        await aboutPage.save();
        res.json(aboutPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/aboutpage
// @desc    Create initial about page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let aboutPage = await AboutPage.findOne();
        if (aboutPage) {
            return res.status(400).json({ message: 'About page data already exists' });
        }

        aboutPage = new AboutPage(req.body);
        await aboutPage.save();
        res.json(aboutPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
