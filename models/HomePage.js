const mongoose = require('mongoose');

const homePageSchema = new mongoose.Schema({
    // Hero Section
    hero: {
        title: {
            type: String,
            required: true
        },
        subtitle: {
            type: String,
            required: true
        },
        buttonText: {
            type: String,
            required: true
        },
        backgroundImage: {
            type: String,
            required: true
        }
    },

    // Client Logos Section
    clientLogos: [{
        image: String,
        alt: String
    }],

    // Stats Section
    stats: [{
        value: String,
        label: String
    }],

    // Features Section
    features: {
        title: String,
        subtitle: String,
        linkText: String,
        cards: [{
            title: String,
            description: String
        }]
    },

    // Company Info Section
    companyInfo: {
        logo: String,
        brandName: String,
        companyName: String,
        description: String,
        buttonText: String,
        image: String,
        badgeValue: String,
        badgeLabel: String
    },

    // Call to Action Section
    cta: {
        title: String,
        description: String,
        buttonText: String
    },

    // Metadata
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('HomePage', homePageSchema);
