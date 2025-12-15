const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const auth = require('../middleware/auth');
const fs = require('fs');

// Configure multer for memory storage (Serverless friendly)
const upload = multer({ storage: multer.memoryStorage() });

// @route   POST /api/upload
// @desc    Upload an image to Cloudinary
// @access  Private (Admin only)
router.post('/', auth, upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Upload to Cloudinary using stream
        const uploadStream = (buffer) => {
            return new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    {
                        folder: 'construction-cms',
                        use_filename: true,
                        unique_filename: false
                    },
                    (error, result) => {
                        if (error) return reject(error);
                        resolve(result);
                    }
                );
                stream.end(buffer);
            });
        };

        const result = await uploadStream(req.file.buffer);

        res.json({
            url: result.secure_url,
            public_id: result.public_id
        });
    } catch (err) {
        console.error('Error uploading image:', err);
        res.status(500).json({ message: 'Server Error during upload' });
    }
});

module.exports = router;
