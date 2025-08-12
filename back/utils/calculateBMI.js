const calculateBMI = (weight, height) => {
  if (!weight || !height) return null;
  return (weight / ((height / 100) ** 2)).toFixed(2);
};

module.exports = calculateBMI;
