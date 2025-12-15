const mongoose = require('mongoose');

const ContactPageSchema = new mongoose.Schema({
    hero: {
        title: { type: String, default: 'Get in Touch' },
        description: { type: String, default: 'KGFPL welcomes you to the world of mechanical industry...' }
    },
    contactInfo: {
        phone1: { type: String, default: '+91 98717 97888' },
        phone2: { type: String, default: '0512-3154971' },
        email: { type: String, default: 'info@kunalfabtech.com' },
        address: { type: String, default: 'Arazi 74, Plot No. 4, Hassanpur, Maswanpur, Kalyanpur, Kanpur, U.P. – 208019' },
        regionalOffice: { type: String, default: '' }
    }
});

module.exports = mongoose.model('ContactPage', ContactPageSchema);
