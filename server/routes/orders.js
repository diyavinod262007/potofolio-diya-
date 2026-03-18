const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { items, total, paymentMethod } = req.body;
    if (!items || !items.length || !total || !paymentMethod) {
      return res.status(400).json({ error: 'Items, total, and paymentMethod are required.' });
    }
    const order = new Order({ items, total, paymentMethod });
    await order.save();
    res.status(201).json({ success: true, orderId: order._id, message: 'Order placed successfully!' });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Server error. Please try again.' });
  }
});

// GET /api/orders (for admin review)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

module.exports = router;
