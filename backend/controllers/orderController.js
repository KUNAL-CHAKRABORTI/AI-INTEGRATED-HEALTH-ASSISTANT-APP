const Order = require('../models/Order');

// Helper to read user id from auth middleware (supports either id or _id)
function getUserId(req) {
  if (!req.user) return null;
  return req.user.id || req.user._id || null;
}

exports.placeOrder = async (req, res) => {
  console.log('🔥 placeOrder called');
  console.log('Headers Authorization present:', !!req.headers.authorization);
  console.log('Request user (raw):', req.user ? { id: req.user._id, email: req.user.email } : null);
  console.log('Request body:', req.body);

  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized - user not found on request' });

    const { customerName, email, phone, deliveryAddress, products, paymentMethod, totalAmount, totalPrice } = req.body;

    // Basic validation with clear messages
    if (!customerName) return res.status(400).json({ success: false, message: 'customerName is required' });
    if (!email) return res.status(400).json({ success: false, message: 'email is required' });
    if (!phone) return res.status(400).json({ success: false, message: 'phone is required' });
    if (!deliveryAddress) return res.status(400).json({ success: false, message: 'deliveryAddress is required' });
    if (!products || !Array.isArray(products) || products.length === 0) return res.status(400).json({ success: false, message: 'products array is required' });

    for (const [i, p] of products.entries()) {
      if (!(p.name || p.productName)) return res.status(400).json({ success: false, message: `products[${i}].name or productName is required` });
      if (typeof p.price !== 'number') return res.status(400).json({ success: false, message: `products[${i}].price must be a number` });
      if (typeof p.quantity !== 'number') return res.status(400).json({ success: false, message: `products[${i}].quantity must be a number` });
    }

    // Prefer explicit total from client if provided, otherwise compute
    const computedTotal = products.reduce((sum, p) => sum + (p.price * p.quantity), 0);
    const finalTotal = typeof totalAmount === 'number' ? totalAmount : (typeof totalPrice === 'number' ? totalPrice : computedTotal);

    const order = new Order({
      user: userId,
      customerName,
      email,
      phone,
      deliveryAddress,
      products,
      totalAmount: finalTotal,
      paymentMethod,
    });

    const saved = await order.save();
    console.log('Order saved with id:', saved._id);

    return res.status(201).json({ success: true, message: 'Order placed successfully', orderId: saved._id });
  } catch (err) {
    console.error('placeOrder error:', err);
    // Return detailed error in development for debugging
    if (process.env.NODE_ENV === 'development') {
      return res.status(500).json({ success: false, message: err.message, stack: err.stack });
    }
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getMyOrders = async (req, res) => {
  console.log('🔥 getMyOrders called for user:', req.user ? req.user._id : null);
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ success: false, message: 'Unauthorized - user not found' });

    // Support both `user` and `userId` fields in the Order schema
    const orders = await Order.find({ $or: [{ user: userId }, { userId: userId }] }).sort({ createdAt: -1 });
    return res.json({ success: true, orders });
  } catch (err) {
    console.error('getMyOrders error:', err);
    if (process.env.NODE_ENV === 'development') {
      return res.status(500).json({ success: false, message: err.message, stack: err.stack });
    }
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
