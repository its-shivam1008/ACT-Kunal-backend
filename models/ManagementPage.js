const mongoose = require('mongoose');

const managementPageSchema = new mongoose.Schema({
    managementTeam: [{
        name: { type: String, required: true },
        title: { type: String, required: true },
        img: { type: String, required: true }
    }],
    leadershipTeam: [{
        name: { type: String, required: true },
        title: { type: String, required: true },
        img: { type: String, required: true }
    }],
    cta: {
        title: { type: String, required: true },
        description: { type: String, required: true },
        buttonText: { type: String, required: true }
    }
}, { timestamps: true });

module.exports = mongoose.model('ManagementPage', managementPageSchema);
