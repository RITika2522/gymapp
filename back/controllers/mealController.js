const MealPlan = require('../models/MealPlan');

// Create meal plan (Admin)
const createMealPlan = async (req, res) => {
  const mealPlan = await MealPlan.create(req.body);
  res.status(201).json(mealPlan);
};

// Get meal plans (filtered by goal/diet)
const getMealPlans = async (req, res) => {
  const { goal, diet } = req.query;
  const filter = {};
  if (goal) filter.goal = goal;
  if (diet) filter.diet = diet;

  const mealPlans = await MealPlan.find(filter);
  res.json(mealPlans);
};

// Update meal plan (Admin)
const updateMealPlan = async (req, res) => {
  const mealPlan = await MealPlan.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!mealPlan) return res.status(404).json({ message: 'Meal plan not found' });
  res.json(mealPlan);
};

// Delete meal plan (Admin)
const deleteMealPlan = async (req, res) => {
  const mealPlan = await MealPlan.findByIdAndDelete(req.params.id);
  if (!mealPlan) return res.status(404).json({ message: 'Meal plan not found' });
  res.json({ message: 'Meal plan deleted' });
};

module.exports = { createMealPlan, getMealPlans, updateMealPlan, deleteMealPlan };
