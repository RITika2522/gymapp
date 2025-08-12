const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  mealPlan: { type: mongoose.Schema.Types.ObjectId, ref: 'MealPlan', required: true },
  subscriptionType: { type: String, enum: ['daily', 'weekly', 'monthly'], required: true },
  status: { type: String, enum: ['pending', 'preparing', 'out-for-delivery', 'delivered'], default: 'pending' },
  deliveryDate: Date,
  address: String,
  paymentStatus: { type: String, enum: ['pending', 'paid', 'failed'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
