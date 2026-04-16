const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

// @desc    Register user
// @route   POST /api/auth/signup
router.post('/signup', async (req, res) => {
  console.log("🔥 Signup API HIT");

  const { name, email, password } = req.body;
  console.log("📦 Data Received:", req.body);

  try {
    const userExists = await User.findOne({ email });
    console.log("🔍 Checking user existence");

    if (userExists) {
      console.log("⚠️ User already exists");
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const user = await User.create({ name, email, password });
    console.log("✅ User created:", user);

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, name: user.name, email: user.email }
    });

  } catch (error) {
    console.log("❌ ERROR:", error);
    res.status(500).json({ success: false, message: error.message });
  }
});

// @desc    Login user
// @route   POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

      res.status(200).json({
        success: true,
        token,
        user: { id: user._id, name: user.name, email: user.email }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
