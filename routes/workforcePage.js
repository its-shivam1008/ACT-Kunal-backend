const express = require('express');
const router = express.Router();
const WorkforcePage = require('../models/WorkforcePage');
const auth = require('../middleware/auth');

// @route   GET /api/workforcepage
// @desc    Get workforce page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const workforcePage = await WorkforcePage.findOne();
        if (!workforcePage) {
            return res.status(404).json({ message: 'Workforce page data not found' });
        }
        res.json(workforcePage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/workforcepage
// @desc    Update workforce page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let workforcePage = await WorkforcePage.findOne();

        if (!workforcePage) {
            workforcePage = new WorkforcePage(req.body);
            await workforcePage.save();
            return res.json(workforcePage);
        }

        const updateData = req.body;
        Object.keys(updateData).forEach(key => {
            workforcePage[key] = updateData[key];
        });

        await workforcePage.save();
        res.json(workforcePage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
