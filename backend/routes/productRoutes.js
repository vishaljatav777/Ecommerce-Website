const express = require("express");
const router = express.Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");

const { protect, admin } = require("../middleware/authMiddleware");


// ==========================
// PUBLIC ROUTES
// ==========================

// Get all products
router.get("/", getProducts);

// Get single product by ID
router.get("/:id", getProductById);


// ==========================
// ADMIN ROUTES (Protected)
// ==========================

// Create product (Admin only)
router.post("/", protect, admin, createProduct);

// Update product (Admin only)
router.put("/:id", protect, admin, updateProduct);

// Delete product (Admin only)
router.delete("/:id", protect, admin, deleteProduct);


module.exports = router;