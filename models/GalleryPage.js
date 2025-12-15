const mongoose = require('mongoose');

const galleryPageSchema = new mongoose.Schema({
    images: [{ type: String, required: true }]
}, { timestamps: true });

module.exports = mongoose.model('GalleryPage', galleryPageSchema);
