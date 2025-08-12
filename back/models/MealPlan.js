const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
    name: { type: String, required: true },
    calories: { type: Number, required: true },
    protein: { type: Number, required: true }, // in grams
    carbs: { type: Number, required: true },   // in grams
    fats: { type: Number, required: true }     // in grams
});

const mealPlanSchema = new mongoose.Schema({
    goal: {
        type: String,
        enum: ['cut', 'bulk', 'maintain'],
        required: true
    },
    diet: {
        type: String,
        enum: ['veg', 'non-veg'],
        required: true
    },
    calories: { type: Number, required: true }, // total calories per day
    protein: { type: Number, required: true },
    carbs: { type: Number, required: true },
    fats: { type: Number, required: true },
    meals: [mealSchema], // array of meals in this plan
    createdBy: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'User', 
        required: true // Trainer who verified/created this plan
    }
}, { timestamps: true });

module.exports = mongoose.model('MealPlan', mealPlanSchema);
