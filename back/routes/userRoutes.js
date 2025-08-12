// routes/userRoutes.js
const express = require('express');
const { updateProfile, getProgress } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.put('/profile', protect, updateProfile);
router.get('/progress', protect, getProgress);

module.exports = router;
