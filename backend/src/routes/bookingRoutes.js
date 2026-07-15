const express = require('express');
const router = express.Router();
const {
  getBookings,
  createBooking,
  cancelBooking,
} = require('../controllers/bookingController');
const { protect } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, getBookings)
  .post(protect, createBooking);

router.route('/:id/cancel')
  .put(protect, cancelBooking);

module.exports = router;
