const express = require('express');
const router = express.Router();
const CertificatePage = require('../models/CertificatePage');
const auth = require('../middleware/auth');
const connectDB = require('../config/db');

// @route   GET /api/certificatepage
// @desc    Get certificate page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const certificatePage = await CertificatePage.findOne();
        if (!certificatePage) {
            return res.status(404).json({ message: 'Certificate page data not found' });
        }
        res.json(certificatePage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/certificatepage
// @desc    Update certificate page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        // Ensure database connection (important for serverless environments like Vercel)
        await connectDB();

        console.log('PUT /api/certificatepage - Request body:', JSON.stringify(req.body, null, 2));

        // Validate request body
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ 
                success: false,
                message: 'Request body is empty' 
            });
        }

        let certificatePage = await CertificatePage.findOne();

        if (!certificatePage) {
            console.log('No existing certificate page found, creating new one');
            // If no data exists, create it
            certificatePage = new CertificatePage(req.body);
            await certificatePage.save();
            return res.json({ success: true, data: certificatePage });
        }

        console.log('Updating existing certificate page');
        // Update existing data
        const updateData = req.body;

        // Handle nested updates properly
        Object.keys(updateData).forEach(key => {
            certificatePage[key] = updateData[key];
        });

        await certificatePage.save();
        console.log('Certificate page updated successfully');
        res.json({ success: true, data: certificatePage });
    } catch (err) {
        console.error('Error in PUT /api/certificatepage:', err);
        
        // Handle Mongoose validation errors
        if (err.name === 'ValidationError') {
            const validationErrors = Object.values(err.errors).map(e => e.message);
            return res.status(400).json({ 
                success: false,
                message: 'Validation Error',
                errors: validationErrors,
                details: err.message
            });
        }

        // Handle other errors
        res.status(500).json({ 
            success: false,
            message: 'Server Error',
            error: err.message,
            stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
        });
    }
});

// @route   POST /api/certificatepage
// @desc    Create initial certificate page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let certificatePage = await CertificatePage.findOne();
        if (certificatePage) {
            return res.status(400).json({ message: 'Certificate page data already exists' });
        }

        certificatePage = new CertificatePage(req.body);
        await certificatePage.save();
        res.json(certificatePage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
