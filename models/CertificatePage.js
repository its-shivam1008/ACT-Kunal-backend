const mongoose = require('mongoose');

const CertificatePageSchema = new mongoose.Schema({
  hero: {
    title: { type: String, default: 'Certificates & Recognition' },
    subtitle: { type: String, default: 'Our Achievements and Certifications' }
  },
  certificates: [{
    image: { type: String, required: false }, // Optional
    title: { type: String, required: true }, // Required
    description: { type: String, required: false }, // Optional
    issuedBy: { type: String }, // Optional
    issuedDate: { type: String } // Optional
  }]
}, {
  timestamps: true
});

module.exports = mongoose.model('CertificatePage', CertificatePageSchema);
