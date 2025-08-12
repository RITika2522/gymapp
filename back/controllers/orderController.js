const Order = require('../models/Order');

// Create new order
const createOrder = async (req, res) => {
  const { mealPlan, subscriptionType, deliveryDate, address } = req.body;

  const order = await Order.create({
    user: req.user._id,
    mealPlan,
    subscriptionType,
    deliveryDate,
    address
  });

  res.status(201).json(order);
};

// Get logged-in user's orders
const getUserOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).populate('mealPlan');
  res.json(orders);
};

// Get all orders (Admin)
const getAllOrders = async (req, res) => {
  const orders = await Order.find().populate('user mealPlan');
  res.json(orders);
};

// Update order status (Admin/Kitchen)
const updateOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });

  order.status = req.body.status || order.status;
  await order.save();
  res.json(order);
};

module.exports = { createOrder, getUserOrders, getAllOrders, updateOrderStatus };
