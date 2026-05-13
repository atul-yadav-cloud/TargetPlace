const express = require('express');
const router = express.Router();
const { createOrder, verifyPayment } = require('../controllers/walletController');
const auth = require('../middleware/authMiddleware');

router.post('/create-order', auth, createOrder);
router.post('/verify', auth, verifyPayment);

module.exports = router;