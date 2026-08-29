const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import database
const sequelize = require('./config/database');

// Import models - IMPORTANT: Models must be imported before sync
const User = require('./models/User');
const Category = require('./models/Category');
const Machinery = require('./models/Machinery');
const Rental = require('./models/Rental');

// Import routes
const authRoutes = require('./routes/authRoutes');
const machineryRoutes = require('./routes/machineryRoutes');
const rentalRoutes = require('./routes/rentalRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/machinery', machineryRoutes);
app.use('/api/rentals', rentalRoutes);

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  
  if (err instanceof multer?.MulterError) {
    return res.status(400).json({
      success: false,
      message: 'File upload error: ' + err.message,
    });
  }

  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error',
  });
});

// Sync database and start server
sequelize.sync().then(() => {
  console.log('✓ Database tables synchronized');
}).catch((err) => {
  console.error('✗ Error syncing database:', err);
});

module.exports = app;
