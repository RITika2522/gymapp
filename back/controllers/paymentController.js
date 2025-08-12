const Razorpay = require('razorpay');
const crypto = require('crypto');
const Payment = require('../models/Payment');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// Create Razorpay order
const createPayment = async (req, res) => {
  const { amount, orderId } = req.body;

  const options = {
    amount: amount * 100, // in paise
    currency: 'INR',
    receipt: `receipt_order_${orderId}`
  };

  try {
    const razorpayOrder = await razorpay.orders.create(options);
    res.json({ id: razorpayOrder.id, currency: razorpayOrder.currency, amount: razorpayOrder.amount });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify Razorpay payment
const verifyPayment = async (req, res) => {
  const { orderId, paymentId, signature } = req.body;

  const body = orderId + '|' + paymentId;
  const expectedSignature = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest('hex');

  if (expectedSignature === signature) {
    await Payment.create({
      order: req.body.dbOrderId,
      user: req.user._id,
      amount: req.body.amount,
      currency: 'INR',
      paymentId,
      razorpayOrderId: orderId,
      razorpaySignature: signature,
      status: 'paid'
    });
    res.json({ message: 'Payment verified successfully' });
  } else {
    res.status(400).json({ message: 'Payment verification failed' });
  }
};

module.exports = { createPayment, verifyPayment };
