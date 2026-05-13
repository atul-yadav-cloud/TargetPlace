const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['buy', 'earn', 'redeem', 'escrow_lock', 'escrow_release'],
    required: true
  },
  stars: {
    type: Number,
    required: true
  },
  amountInINR: {
    type: Number, // Sirf 'buy' aur 'redeem' ke waqt use hoga
    default: 0
  },
  status: {
    type: String,
    enum: ['pending', 'success', 'failed'],
    default: 'pending'
  },
  razorpay_payment_id: {
    type: String, // Payment tracking ke liye
    default: null
  },
  taskId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Task', // Agar transaction kisi specific task se judi hai
    default: null
  }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);