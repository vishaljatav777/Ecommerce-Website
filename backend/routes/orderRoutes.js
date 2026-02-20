const express = require("express");
const router = express.Router();
const express = require("express");
const Order = require("../models/Order");

// ✅ Get Orders By User
router.get("/user/:userId", async (req, res) => {
  try {
    const orders = await Order.find({ user: req.params.userId })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch orders" });
  }
});
const {
  createOrder,
  getUserOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

const { protect, admin } = require("../middleware/authMiddleware");

// USER ROUTES
router.post("/", protect, createOrder);
router.get("/", protect, getUserOrders);

// ADMIN ROUTES
router.get("/all", protect, admin, getAllOrders);
router.put("/:id", protect, admin, updateOrderStatus);

module.exports = router;