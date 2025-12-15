const express = require('express');
const router = express.Router();
const ResourcesPage = require('../models/ResourcesPage');
const auth = require('../middleware/auth');

// @route   GET /api/resourcespage
// @desc    Get resources page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const resourcesPage = await ResourcesPage.findOne();
        if (!resourcesPage) {
            return res.status(404).json({ message: 'Resources page data not found' });
        }
        res.json(resourcesPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/resourcespage
// @desc    Update resources page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let resourcesPage = await ResourcesPage.findOne();

        if (!resourcesPage) {
            resourcesPage = new ResourcesPage(req.body);
            await resourcesPage.save();
            return res.json(resourcesPage);
        }

        const updateData = req.body;
        Object.keys(updateData).forEach(key => {
            resourcesPage[key] = updateData[key];
        });

        await resourcesPage.save();
        res.json(resourcesPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
