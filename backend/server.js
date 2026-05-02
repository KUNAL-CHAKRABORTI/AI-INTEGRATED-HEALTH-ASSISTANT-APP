const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

// Connect DB
connectDB();

const symptomsRouter = require('./routes/symptoms');
const chatbotRouter = require('./routes/chatbot');
const healthscoreRouter = require('./routes/healthscore');
const authRouter = require('./routes/authRoutes');
const cartRouter = require('./routes/cartRoutes');
const orderRouter = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Simple request logger to help debug route issues
app.use((req, res, next) => {
  console.log(`Incoming request: ${req.method} ${req.originalUrl}`);
  next();
});

// Routes
app.use('/api/auth', authRouter);
app.use('/api/cart', cartRouter);
app.use('/api/order', orderRouter);
app.use('/api/symptoms', symptomsRouter);
app.use('/api/chatbot', chatbotRouter);
// Log whether GROQ key is present for debugging (do NOT print the key itself)
console.log('GROQ_API_KEY present:', !!process.env.GROQ_API_KEY);
app.use('/api/healthscore', healthscoreRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'AI Health Assistant API is running with MongoDB' });
});

app.post("/api/appointments", (req, res) => {
  console.log("Appointment data:", req.body);

  res.status(201).json({
    success: true,
    message: "Appointment booked successfully",
    appointment: req.body,
  });
});

// Handle unhandled routes
app.use('*', (req, res) => {
  console.warn('Unhandled route:', req.method, req.originalUrl);
  res.status(404).json({ success: false, message: 'Route not found' });
});

// Global Error Handler - Fixes uncaught async errors
app.use((err, req, res, next) => {
  console.error('ERROR:', err.stack);
  res.status(500).json({ 
    success: false, 
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

