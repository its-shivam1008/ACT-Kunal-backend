const express = require('express');
const router = express.Router();
const Layout = require('../models/Layout');
const auth = require('../middleware/auth');
const connectDB = require('../config/db');

// Get layout data
router.get('/', async (req, res) => {
    try {
        // Ensure database connection in serverless environment
        await connectDB();
        
        let layout = await Layout.findOne();

        // If no layout exists, return default empty structure or create one
        if (!layout) {
            // Option 1: Return 404
            // return res.status(404).json({ message: 'Layout data not found' });

            // Option 2: Create default on the fly (better for "just works" experience)
            layout = new Layout();
            await layout.save();
        }

        res.json(layout);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update layout data
router.put('/', auth, async (req, res) => {
    try {
        // Ensure database connection in serverless environment
        await connectDB();
        
        let layout = await Layout.findOne();

        if (!layout) {
            layout = new Layout(req.body);
        } else {
            // Update fields
            if (req.body.header) layout.header = { ...layout.header, ...req.body.header };
            if (req.body.footer) layout.footer = { ...layout.footer, ...req.body.footer };
        }

        const updatedLayout = await layout.save();
        res.json(updatedLayout);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
