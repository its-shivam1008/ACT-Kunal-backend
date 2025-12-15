const mongoose = require('mongoose');

const workforcePageSchema = new mongoose.Schema({
    indirect: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        count: { type: String, required: true },
        subtitle: { type: String, required: true }
    },
    direct: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        count: { type: String, required: true },
        subtitle: { type: String, required: true }
    },
    cta: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true },
        buttonText: { type: String, required: true },
        buttonLink: { type: String, required: true }
    }
}, { timestamps: true });

module.exports = mongoose.model('WorkforcePage', workforcePageSchema);
