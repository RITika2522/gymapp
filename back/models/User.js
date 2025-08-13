const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const calculateBMI = require('../utils/calculateBMI');
const calculateTDEE = require('../utils/calculateTDEE');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please add a name'],
    },
    email: {
        type: String,
        required: [true, 'Please add an email'],
        unique: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, 'Please add a valid email']
    },
    password: {
        type: String,
        required: [true, 'Please add a password'],
        minlength: 6,
        select: false
    },
    phoneNumber: {
        type: String,
        required: [true, 'Please add a phone number'],
        match: [/^[0-9]{10}$/, 'Please add a valid 10-digit phone number']
    },
    gender: {
        type: String,
        required: [true, 'Please select a gender'],
        enum: ['male', 'female', 'other']
    },
    height: {
        type: Number,
        required: [true, 'Please add height in cm']
    },
    weight: {
        type: Number,
        required: [true, 'Please add weight in kg']
    },
    age: {
        type: Number,
        required: [true, 'Please add age']
    },
    activityLevel: {
        type: String,
        required: [true, 'Please select activity level'],
        enum: ['sedentary', 'light', 'moderate', 'active', 'very active']
    },
    goal: {
        type: String,
        required: [true, 'Please select a goal'],
        enum: ['weight loss', 'maintenance', 'muscle gain']
    },
    diet: {
        type: String,
        required: [true, 'Please select diet preference'],
        enum: ['veg', 'non-veg', 'vegan']
    },
    bmi: {
        type: Number,
        default: function() {
            return calculateBMI(this.weight, this.height);
        }
    },
    tdee: {
        type: Number,
        default: function() {
            return calculateTDEE(
                this.weight,
                this.height,
                this.age,
                this.gender,
                this.activityLevel
            );
        }
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Encrypt password using bcrypt
userSchema.pre('save', async function(next) {
    if (!this.isModified('password')) {
        next();
    }
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
});

// Match password method
userSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);