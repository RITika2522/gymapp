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

module.exports = calculateTDEE;
