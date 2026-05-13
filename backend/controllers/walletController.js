const Razorpay = require('razorpay');
const crypto = require('crypto');
const User = require('../models/User');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 1. Create Order (Rupees to Stars logic)
exports.createOrder = async (req, res) => {
  try {
    const { amount } = req.body; // Amount in Rupees (e.g., 100)

    const options = {
      amount: amount * 100, // Razorpay works in Paise
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    res.status(500).send('Order Creation Failed');
  }
};

// 2. Verify Payment & Add Stars (100 INR = 90 Stars)
exports.verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, amountInRupees } = req.body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign.toString())
      .digest("hex");

    if (razorpay_signature === expectedSign) {
      // Payment is Authentic
      const user = await User.findById(req.user.id);
      
      // LOGIC: 100 INR = 90 Stars
      // Stars = (amount / 100) * 90
      const starsToAdd = (amountInRupees / 100) * 90;
      
      user.starBalance += starsToAdd;
      await user.save();

      res.json({ msg: "Payment Success", starBalance: user.starBalance });
    } else {
      res.status(400).json({ msg: "Invalid Signature" });
    }
  } catch (err) {
    res.status(500).send('Payment Verification Failed');
  }
};

// walletController.js ke andar verifyPayment logic mein:
const newTransaction = new Transaction({
  user: req.user.id,
  type: 'buy',
  stars: starsToAdd,
  amountInINR: amountInRupees,
  status: 'success',
  razorpay_payment_id: razorpay_payment_id
});
await newTransaction.save();