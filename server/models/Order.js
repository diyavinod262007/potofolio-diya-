const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  id: Number,
  name: String,
  category: String,
  price: Number,
  quantity: Number,
  image: String
});

const orderSchema = new mongoose.Schema({
  items: [orderItemSchema],
  total: {
    type: Number,
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['upi', 'card', 'netbanking'],
    required: true
  },
  status: {
    type: String,
    default: 'confirmed'
  }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
