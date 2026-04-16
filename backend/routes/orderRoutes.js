const express = require('express');
const { protect } = require('../middleware/auth');
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const { placeOrder, getMyOrders } = require('../controllers/orderController');

const router = express.Router();

// @desc    Create order from cart
// @route   POST /api/order/create
router.post('/create', protect, async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id });

    if (!cart || cart.products.length === 0) {
      return res.status(400).json({ success: false, message: 'Cart is empty' });
    }

    const totalPrice = cart.products.reduce((sum, p) => sum + p.price * p.quantity, 0);

    const order = new Order({
      userId: req.user._id,
      products: cart.products,
      totalPrice
    });

    await order.save();

    // Clear cart after order
    await Cart.findOneAndUpdate({ userId: req.user._id }, { products: [] });

    res.status(201).json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Place order (controller)
router.post('/', protect, placeOrder);

// @desc    Get my orders (controller)
router.get('/', protect, getMyOrders);

// @desc    Get user orders by ID
router.get('/:userId', protect, async (req, res) => {
  try {
    if (req.user._id.toString() !== req.params.userId) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    const orders = await Order.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
