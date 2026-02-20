const User = require("../models/User");
const Product = require("../models/Product");

// Add to Cart
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const user = await User.findById(req.user._id);

    const productExists = await Product.findById(productId);
    if (!productExists) {
      return res.status(404).json({ message: "Product not found" });
    }

    const itemIndex = user.cart.findIndex(
      item => item.product.toString() === productId
    );

    if (itemIndex > -1) {
      user.cart[itemIndex].quantity += quantity;
    } else {
      user.cart.push({ product: productId, quantity });
    }

    await user.save();
    res.json({ message: "Product added to cart", cart: user.cart });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Cart
exports.getCart = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate("cart.product");

    res.json(user.cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Remove from Cart
exports.removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;

    const user = await User.findById(req.user._id);

    user.cart = user.cart.filter(
      item => item.product.toString() !== productId
    );

    await user.save();

    res.json({ message: "Product removed from cart", cart: user.cart });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};