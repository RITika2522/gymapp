// routes/mealRoutes.js
const express = require('express');
const { createMealPlan, getMealPlans, updateMealPlan, deleteMealPlan } = require('../controllers/mealController');
const { protect, admin } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/', protect, admin, createMealPlan);
router.get('/', protect, getMealPlans);
router.put('/:id', protect, admin, updateMealPlan);
router.delete('/:id', protect, admin, deleteMealPlan);

module.exports = router;
