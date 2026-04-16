const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./models/User');
const Order = require('./models/Order');
const Cart = require('./models/Cart');

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('Connected to MongoDB Atlas');

    // Test User
    const newUser = new User({
      name: 'Test User',
      email: 'test@example.com',
      password: '123456'
    });
    await newUser.save();
    console.log('User saved:', newUser.email);

    // Test Cart
    const newCart = new Cart({
      userId: newUser._id,
      products: [{ productName: 'Paracetamol', price: 10, quantity: 2 }]
    });
    await newCart.save();
    console.log('Cart saved');

    // Test Order
    const newOrder = new Order({
      userId: newUser._id,
      products: [{ productName: 'Creatine', price: 1200, quantity: 1 }],
      totalPrice: 1200
    });
    await newOrder.save();
    console.log('Order saved');

    mongoose.disconnect();
  })
  .catch(err => console.error('Error:', err.message));

