const express = require('express');
const router = express.Router();
const CareerPage = require('../models/CareerPage');
const auth = require('../middleware/auth');

// Get Career Page Data
router.get('/', async (req, res) => {
    try {
        let careerPage = await CareerPage.findOne();
        if (!careerPage) {
            careerPage = new CareerPage();
            await careerPage.save();
        }
        res.json(careerPage);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update Career Page Data
router.put('/', auth, async (req, res) => {
    try {
        const updateData = req.body;
        let careerPage = await CareerPage.findOne();
        if (!careerPage) {
            careerPage = new CareerPage(updateData);
        } else {
            Object.keys(updateData).forEach(key => {
                careerPage[key] = updateData[key];
            });
        }
        await careerPage.save();
        res.json(careerPage);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
