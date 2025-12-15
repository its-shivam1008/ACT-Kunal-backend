const express = require('express');
const router = express.Router();
const ProjectPage = require('../models/ProjectPage');
const auth = require('../middleware/auth');
const connectDB = require('../config/db');

// @route   GET /api/projectpage
// @desc    Get project page data
// @access  Public
router.get('/', async (req, res) => {
    try {
        const projectPage = await ProjectPage.findOne();
        if (!projectPage) {
            return res.status(404).json({ message: 'Project page data not found' });
        }
        res.json(projectPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// @route   PUT /api/projectpage
// @desc    Update project page data
// @access  Private (Admin only)
router.put('/', auth, async (req, res) => {
    try {
        // Ensure database connection (important for serverless environments like Vercel)
        await connectDB();

        console.log('PUT /api/projectpage - Request body:', JSON.stringify(req.body, null, 2));

        // Validate request body
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ 
                success: false,
                message: 'Request body is empty' 
            });
        }

        let projectPage = await ProjectPage.findOne();

        if (!projectPage) {
            console.log('No existing project page found, creating new one');
            projectPage = new ProjectPage(req.body);
            await projectPage.save();
            return res.json({ success: true, data: projectPage });
        }

        console.log('Updating existing project page');
        const updateData = req.body;
        Object.keys(updateData).forEach(key => {
            projectPage[key] = updateData[key];
        });

        await projectPage.save();
        console.log('Project page updated successfully');
        res.json({ success: true, data: projectPage });
    } catch (err) {
        console.error('Error in PUT /api/projectpage:', err);
        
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

// @route   POST /api/projectpage
// @desc    Create initial project page data (for seeding)
// @access  Private (Admin only)
router.post('/', auth, async (req, res) => {
    try {
        let projectPage = await ProjectPage.findOne();
        if (projectPage) {
            return res.status(400).json({ message: 'Project page data already exists' });
        }

        projectPage = new ProjectPage(req.body);
        await projectPage.save();
        res.json(projectPage);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
