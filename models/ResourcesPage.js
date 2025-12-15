const mongoose = require('mongoose');

const resourcesPageSchema = new mongoose.Schema({
    items: [{
        name: { type: String, required: true },
        type: { type: String, required: true },
        quantity: { type: Number, required: true },
        image: { type: String, required: true }
    }],
    cta: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true },
        buttonText: { type: String, required: true },
        buttonLink: { type: String, required: true }
    }
}, { timestamps: true });

module.exports = mongoose.model('ResourcesPage', resourcesPageSchema);
