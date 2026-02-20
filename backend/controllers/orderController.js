const Order = require("../models/Order");
const User = require("../models/User");

// ==============================
// CREATE ORDER (User)
// ==============================
exports.createOrder = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate("cart.product");

    if (!user || user.cart.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const totalAmount = user.cart.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);

    const order = await Order.create({
      user: req.user._id,
      orderItems: user.cart,
      totalAmount,
      shippingAddress: req.body.shippingAddress
    });

    user.cart = [];
    await user.save();

    res.status(201).json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ==============================
// GET USER ORDERS
// ==============================
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("orderItems.product");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ==============================
// ADMIN: GET ALL ORDERS
// ==============================
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("orderItems.product");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// ==============================
// ADMIN: UPDATE ORDER STATUS
// ==============================
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.orderStatus = status;
    await order.save();

    res.json({
      message: "Order status updated",
      order
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};