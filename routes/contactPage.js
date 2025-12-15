const express = require('express');
const router = express.Router();
const ContactPage = require('../models/ContactPage');
const auth = require('../middleware/auth');

// Get Contact Page Data
router.get('/', async (req, res) => {
    try {
        let contactPage = await ContactPage.findOne();
        if (!contactPage) {
            contactPage = new ContactPage();
            await contactPage.save();
        }
        res.json(contactPage);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

// Update Contact Page Data
router.put('/', auth, async (req, res) => {
    try {
        const updateData = req.body;
        let contactPage = await ContactPage.findOne();
        if (!contactPage) {
            contactPage = new ContactPage(updateData);
        } else {
            Object.keys(updateData).forEach(key => {
                contactPage[key] = updateData[key];
            });
        }
        await contactPage.save();
        res.json(contactPage);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;
