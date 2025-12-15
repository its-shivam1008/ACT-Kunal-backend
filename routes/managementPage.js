const express = require('express');
const router = express.Router();
const ManagementPage = require('../models/ManagementPage');
const auth = require('../middleware/auth');

// @route   GET /api/managementpage
// @desc    Get management page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const managementPage = await ManagementPage.findOne();
        if (!managementPage) {
            return res.status(404).json({ message: 'Management page data not found' });
        }
        res.json(managementPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/managementpage
// @desc    Update management page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let managementPage = await ManagementPage.findOne();

        if (!managementPage) {
            managementPage = new ManagementPage(req.body);
            await managementPage.save();
            return res.json(managementPage);
        }

        const updateData = req.body;
        Object.keys(updateData).forEach(key => {
            managementPage[key] = updateData[key];
        });

        await managementPage.save();
        res.json(managementPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/managementpage
// @desc    Create initial management page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let managementPage = await ManagementPage.findOne();
        if (managementPage) {
            return res.status(400).json({ message: 'Management page data already exists' });
        }

        managementPage = new ManagementPage(req.body);
        await managementPage.save();
        res.json(managementPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
