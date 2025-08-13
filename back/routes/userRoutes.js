// routes/userRoutes.js
const express = require('express');
const { updateProfile, getProgress } = require('../controllers/usercontroller');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.put('/profile', protect, updateProfile);
router.get('/progress', protect, getProgress);

module.exports = router;
