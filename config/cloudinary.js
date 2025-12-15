const cloudinary = require('cloudinary').v2;
require('dotenv').config();

if (process.env.CLOUDINARY_URL) {
    const regex = /^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/;
    const match = process.env.CLOUDINARY_URL.match(regex);
    if (match) {
        cloudinary.config({
            cloud_name: match[3],
            api_key: match[1],
            api_secret: match[2],
            secure: true
        });
    } else {
        console.error('Invalid CLOUDINARY_URL format');
    }
} else {
    console.error('WARNING: CLOUDINARY_URL is not set in .env');
}

module.exports = cloudinary;
