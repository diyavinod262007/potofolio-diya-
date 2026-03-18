const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// POST /api/feedback
router.post('/', async (req, res) => {
  try {
    const { email, message } = req.body;
    if (!email || !message) {
      return res.status(400).json({ error: 'Email and message are required.' });
    }
    const feedback = new Feedback({ email, message });
    await feedback.save();
    res.status(201).json({ success: true, message: 'Feedback received. Thank you!' });
  } catch (err) {
    console.error('Feedback error:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// GET /api/feedback (for admin review)
router.get('/', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
