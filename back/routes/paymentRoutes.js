// routes/paymentRoutes.js
const express = require('express');
const { createPayment, verifyPayment } = require('../controllers/paymentcontroller');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/create', protect, createPayment);
router.post('/verify', protect, verifyPayment);

module.exports = router;
