const User = require('../models/User');

// BMI formula
const calculateBMI = (weight, height) => {
  if (!weight || !height) return null;
  return (weight / ((height / 100) ** 2)).toFixed(2);
};

// TDEE formula (Mifflin-St Jeor)
const calculateTDEE = (weight, height, age, gender, activityLevel) => {
  if (!weight || !height || !age || !gender) return null;
  
  let bmr;
  if (gender === 'male') {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725
  };

  return Math.round(bmr * (multipliers[activityLevel] || 1.2));
};

// @desc Update profile
// @route PUT /api/users/profile
// @access Private
const updateProfile = async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.phone = req.body.phone || user.phone;
    user.gender = req.body.gender || user.gender;
    user.height = req.body.height || user.height;
    user.weight = req.body.weight || user.weight;
    user.activityLevel = req.body.activityLevel || user.activityLevel;
    user.goal = req.body.goal || user.goal;
    user.diet = req.body.diet || user.diet;

    // BMI & TDEE update
    user.bmi = calculateBMI(user.weight, user.height);
    user.tdee = calculateTDEE(user.weight, user.height, req.body.age || 25, user.gender, user.activityLevel);

    await user.save();
    res.json(user);
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

// @desc Get progress (BMI & weight history)
// @route GET /api/users/progress
// @access Private
const getProgress = async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    res.json({
      bmi: user.bmi,
      tdee: user.tdee,
      height: user.height,
      weight: user.weight,
      goal: user.goal,
      diet: user.diet
    });
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};

module.exports = { updateProfile, getProgress };
