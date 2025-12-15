const mongoose = require('mongoose');

const aboutPageSchema = new mongoose.Schema({
    hero: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true },
        description: { type: String, required: true },
        backgroundImage: { type: String, required: true }
    },
    companyInfo: {
        title: { type: String, required: true },
        subtitle: { type: String, required: true },
        description1: { type: String, required: true },
        description2: { type: String, required: true },
        description3: { type: String, required: true },
        description4: { type: String, required: true },
        description5: { type: String, required: true },
        listItems: [{ type: String }], // For the bullet points
        description6: { type: String, required: true },
        description7: { type: String, required: true },
        description8: { type: String, required: true },
        closingText: { type: String, required: true }
    },
    stats: [{
        value: { type: String, required: true },
        label: { type: String, required: true }
    }],
    bestThing: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        cards: [{
            title: { type: String, required: true },
            icon: { type: String, required: true } // We'll store the icon name
        }]
    },
    cta: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        buttonText: { type: String, required: true }
    }
}, { timestamps: true });

module.exports = mongoose.model('AboutPage', aboutPageSchema);
