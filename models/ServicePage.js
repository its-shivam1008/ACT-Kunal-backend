const mongoose = require('mongoose');

const servicePageSchema = new mongoose.Schema({
    services: [{
        title: { type: String, required: true },
        desc: { type: String, required: true },
        image: { type: String, required: true }
    }],
    cta: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        buttonText: { type: String, required: true }
    }
}, { timestamps: true });

module.exports = mongoose.model('ServicePage', servicePageSchema);
