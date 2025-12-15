const mongoose = require('mongoose');

const CareerPageSchema = new mongoose.Schema({
    hero: {
        title: { type: String, default: 'Join Our Team' },
        description: { type: String, default: "We're always looking for talented, passionate individuals..." }
    },
    whyWork: {
        title: { type: String, default: 'Why work with us?' },
        points: { type: [String], default: [
            'Opportunity to work on landmark national projects',
            'Continuous learning and skill development programs',
            'Best-in-class safety standards and work culture'
        ]}
    }
});

module.exports = mongoose.model('CareerPage', CareerPageSchema);
