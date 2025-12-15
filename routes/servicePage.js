const express = require('express');
const router = express.Router();
const ServicePage = require('../models/ServicePage');
const auth = require('../middleware/auth');

// @route   GET /api/servicepage
// @desc    Get service page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const servicePage = await ServicePage.findOne();
        if (!servicePage) {
            return res.status(404).json({ message: 'Service page data not found' });
        }
        res.json(servicePage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/servicepage
// @desc    Update service page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let servicePage = await ServicePage.findOne();

        if (!servicePage) {
            servicePage = new ServicePage(req.body);
            await servicePage.save();
            return res.json(servicePage);
        }

        const updateData = req.body;
        Object.keys(updateData).forEach(key => {
            servicePage[key] = updateData[key];
        });

        await servicePage.save();
        res.json(servicePage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/servicepage
// @desc    Create initial service page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let servicePage = await ServicePage.findOne();
        if (servicePage) {
            return res.status(400).json({ message: 'Service page data already exists' });
        }

        servicePage = new ServicePage(req.body);
        await servicePage.save();
        res.json(servicePage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
