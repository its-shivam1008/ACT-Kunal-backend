const mongoose = require('mongoose');

const EHSPageSchema = new mongoose.Schema({
  hero: {
    image: { type: String, default: '/image41.jpg' },
    title: { type: String, default: 'Environment Health & Safety' }
  },
  content: {
    title: { type: String, default: 'Environment Health & Safety' },
    bulletPoints: [{
      text: { type: String }
    }]
  },
  achievements: {
    title: { type: String, default: 'Our Achievement' },
    images: [{ type: String }]
  },
  teamPhotos: [{ type: String }]
}, {
  timestamps: true
});

module.exports = mongoose.model('EHSPage', EHSPageSchema);
