const mongoose = require('mongoose');

const missionPageSchema = new mongoose.Schema({
    hero: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true },
        backgroundImage: { type: String, required: true }
    },
    vision: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        image: { type: String, required: true }
    },
    mission: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        image: { type: String, required: true },
        listItems: [{
            title: { type: String, required: true },
            description: { type: String, required: true }
        }]
    },
    cta: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        buttonText: { type: String, required: true }
    }
}, { timestamps: true });

module.exports = mongoose.model('MissionPage', missionPageSchema);
