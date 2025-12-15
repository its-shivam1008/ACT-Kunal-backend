const express = require('express');
const router = express.Router();
const MissionPage = require('../models/MissionPage');
const auth = require('../middleware/auth');

// @route   GET /api/missionpage
// @desc    Get mission page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const missionPage = await MissionPage.findOne();
        if (!missionPage) {
            return res.status(404).json({ message: 'Mission page data not found' });
        }
        res.json(missionPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/missionpage
// @desc    Update mission page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let missionPage = await MissionPage.findOne();

        if (!missionPage) {
            // If no data exists, create it
            missionPage = new MissionPage(req.body);
            await missionPage.save();
            return res.json(missionPage);
        }

        // Update existing data
        const updateData = req.body;

        // Handle nested updates properly
        Object.keys(updateData).forEach(key => {
            missionPage[key] = updateData[key];
        });

        await missionPage.save();
        res.json(missionPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/missionpage
// @desc    Create initial mission page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let missionPage = await MissionPage.findOne();
        if (missionPage) {
            return res.status(400).json({ message: 'Mission page data already exists' });
        }

        missionPage = new MissionPage(req.body);
        await missionPage.save();
        res.json(missionPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
