const express = require('express');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/auth.routes');
const transactionRoutes = require('./routes/transaction.routes');
const dashboardRoutes = require('./routes/dashboard.routes')

// Import global error handler
const errorHandler = require('./middlewares/errorHandler');

// Import cookie parser middleware
const cookieParser = require('cookie-parser');

// Initialize Express app
const app = express();

// Trust first proxy (if behind a proxy like Nginx)
app.set('trust proxy', 1);

// Middleware to parse JSON bodies
app.use(cors({
  origin: process.env.CLIENT_URL, // Adjust this to your frontend URL
  credentials: true, // Allow cookies to be sent
}));
app.use(express.json());

// Sample route
app.get('/', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Welcome to the Express.js server!',
  });
});

// Middleware to parse cookies
app.use(cookieParser());

// auth routes
app.use('/api/auth', authRoutes);

// transaction routes
app.use('/api/transactions', transactionRoutes);

app.use('/api/dashboard', dashboardRoutes)

// 404 handler for unknown routes
app.use((req, res, next) => {
  const error = new Error('Route not found');
  error.statusCode = 404;
  next(error);
})

// Global error handling middleware
app.use(errorHandler);

module.exports = app;