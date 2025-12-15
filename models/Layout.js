const mongoose = require('mongoose');

const layoutSchema = new mongoose.Schema({
    header: {
        logo: {
            type: String,
            required: true,
            default: '/logo.jpeg'
        },
        brandName: {
            type: String,
            required: true,
            default: 'KUNAL'
        },
        phone: {
            type: String,
            default: '+91 8200 417 508'
        },
        quoteButtonText: {
            type: String,
            default: 'GET A QUOTE'
        }
    },
    footer: {
        logo: {
            type: String,
            required: true,
            default: '/logo.jpeg'
        },
        brandName: {
            type: String,
            required: true,
            default: 'KUNAL'
        },
        companyName: {
            type: String,
            required: true,
            default: 'Kunal Global Fabtech Pvt. Ltd.'
        },
        address: {
            type: String,
            required: true,
            default: 'Arazi 74, Plot No. 4, Hassanpur, Maswanpur, Kalyanpur, Kanpur, U.P. – 208019'
        },
        mailLoginText: {
            type: String,
            default: 'Mail Login'
        },
        contactInfo: {
            phone1: { type: String, default: '+91 98717 97888' },
            phone2: { type: String, default: '0512-3154971' },
            email: { type: String, default: 'info@kunalfabtech.com' },
            socialHandle: { type: String, default: '@kunalfabtech' }
        },
        copyrightText: {
            type: String,
            default: 'Kunal Global Fabtech Pvt. Ltd. – All rights reserved.'
        },
        designedByText: {
            type: String,
            default: 'Avyukt Core Technology'
        },
        designedByLink: {
            type: String,
            default: '#'
        }
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Layout', layoutSchema);
