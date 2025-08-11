const express = require('express');
const { nanoid } = require('nanoid');
const Url = require('../models/Urll');

const router = express.Router();

// POST /api/shorten
router.post('/shorten', async (req, res) => {
    const { original_url } = req.body;

    if (!original_url) {
        return res.status(400).json({ error: 'Original URL is required' });
    }

    try {
        let short_code = nanoid(6);
        const newUrl = await Url.create({ original_url, short_code });
        res.json({ shortUrl: `${process.env.BASE_URL}/${short_code}` });
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// GET /:shortcode
router.get('/:shortcode', async (req, res) => {
    try {
        const urlData = await Url.findOne({ short_code: req.params.shortcode });
        if (!urlData) return res.status(404).json({ error: 'Not found' });

        urlData.visit_count += 1;
        await urlData.save();

        res.redirect(urlData.original_url);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
});

// BGET /api/admin/urls
router.get('/api/admin/urls', async (req, res) => {
    const urls = await Url.find().sort({ createdAt: -1 });
    res.json(urls);
});

module.exports = router;
