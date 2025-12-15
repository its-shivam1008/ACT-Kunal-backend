const express = require('express');
const router = express.Router();
const EHSPage = require('../models/EHSPage');
const auth = require('../middleware/auth');

// @route   GET /api/ehspage
// @desc    Get EHS page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const ehsPage = await EHSPage.findOne();
        if (!ehsPage) {
            return res.status(404).json({ message: 'EHS page data not found' });
        }
        res.json(ehsPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/ehspage
// @desc    Update EHS page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let ehsPage = await EHSPage.findOne();

        if (!ehsPage) {
            // If no data exists, create it
            ehsPage = new EHSPage(req.body);
            await ehsPage.save();
            return res.json(ehsPage);
        }

        // Update existing data
        const updateData = req.body;

        // Handle nested updates properly
        Object.keys(updateData).forEach(key => {
            ehsPage[key] = updateData[key];
        });

        await ehsPage.save();
        res.json(ehsPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/ehspage
// @desc    Create initial EHS page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let ehsPage = await EHSPage.findOne();
        if (ehsPage) {
            return res.status(400).json({ message: 'EHS page data already exists' });
        }

        ehsPage = new EHSPage(req.body);
        await ehsPage.save();
        res.json(ehsPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
