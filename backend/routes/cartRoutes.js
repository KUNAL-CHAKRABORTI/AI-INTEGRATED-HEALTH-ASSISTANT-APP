const express = require('express');
const { protect } = require('../middleware/auth');
const Cart = require('../models/Cart');

const router = express.Router();

// @desc    Add to cart
// @route   POST /api/cart/add
router.post('/add', protect, async (req, res) => {
  try {
    const { productName, price, quantity } = req.body;
    let cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      cart = new Cart({
        userId: req.user._id,
        products: [{ productName, price, quantity }]
      });
    } else {
      const productIndex = cart.products.findIndex(p => p.productName === productName);
      if (productIndex > -1) {
        cart.products[productIndex].quantity += quantity;
      } else {
        cart.products.push({ productName, price, quantity });
      }
    }

    await cart.save();
    res.status(200).json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Get user cart
// @route   GET /api/cart/:userId
router.get('/:userId', protect, async (req, res) => {
  try {
    if (req.user._id.toString() !== req.params.userId) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }
    
    const cart = await Cart.findOne({ userId: req.params.userId }).populate('userId', 'name');
    res.status(200).json({ success: true, cart: cart || { products: [] } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Remove from cart
// @route   DELETE /api/cart/remove
router.delete('/remove', protect, async (req, res) => {
  try {
    const { productName } = req.body;
    const cart = await Cart.findOne({ userId: req.user._id });

    if (cart) {
      cart.products = cart.products.filter(p => p.productName !== productName);
      await cart.save();
    }

    res.status(200).json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
