const Order = require("../models/Order");

// Get user orders
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ✅ Get Order Count
const getOrderCount = async (req, res) => {
  try {
    const count = await Order.countDocuments();
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};

// Create order
const createOrder = async (req, res) => {
  try {
    const { items, totalPrice } = req.body;
    const order = await Order.create({
      user: req.user._id,
      items,
      totalPrice,
    });
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getOrders, getOrderCount, createOrder };