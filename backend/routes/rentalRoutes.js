const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createRental,
  completeRental,
  getUserRentals,
} = require('../controllers/rentalController');

const router = express.Router();

// POST /api/rentals - Create a rental (protected)
router.post('/', authMiddleware, createRental);

// GET /api/rentals - Get user's rentals (protected)
router.get('/', authMiddleware, getUserRentals);

// PUT /api/rentals/complete/:id - Complete a rental (protected)
router.put('/complete/:id', authMiddleware, completeRental);

module.exports = router;
