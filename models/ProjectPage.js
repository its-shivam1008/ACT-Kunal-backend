const mongoose = require('mongoose');

const projectPageSchema = new mongoose.Schema({
    projects: [{
        image: { type: String, required: false }, // Optional
        company: { type: String, required: false }, // Optional
        client: { type: String, required: false }, // Optional
        year: { type: String, required: false }, // Optional
        title: { type: String, required: true }, // Required
        nature: { type: String, required: false }, // Optional
        progress: { type: Number, default: 0 }, // Optional, 0-100
        status: { type: String, enum: ['running', 'completed'], default: 'completed' } // Optional with default
    }]
}, { timestamps: true });

module.exports = mongoose.model('ProjectPage', projectPageSchema);
