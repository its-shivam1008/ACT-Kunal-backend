const express = require('express');
const router = express.Router();
const GalleryPage = require('../models/GalleryPage');
const auth = require('../middleware/auth');

// @route   GET /api/gallerypage
// @desc    Get gallery page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const galleryPage = await GalleryPage.findOne();
        if (!galleryPage) {
            return res.status(404).json({ message: 'Gallery page data not found' });
        }
        res.json(galleryPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/gallerypage
// @desc    Update gallery page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        let galleryPage = await GalleryPage.findOne();

        if (!galleryPage) {
            galleryPage = new GalleryPage(req.body);
            await galleryPage.save();
            return res.json(galleryPage);
        }

        const updateData = req.body;
        Object.keys(updateData).forEach(key => {
            galleryPage[key] = updateData[key];
        });

        await galleryPage.save();
        res.json(galleryPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/gallerypage
// @desc    Create initial gallery page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let galleryPage = await GalleryPage.findOne();
        if (galleryPage) {
            return res.status(400).json({ message: 'Gallery page data already exists' });
        }

        galleryPage = new GalleryPage(req.body);
        await galleryPage.save();
        res.json(galleryPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
