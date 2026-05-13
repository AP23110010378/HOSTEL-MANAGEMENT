const express = require('express');
const router = express.Router();
const { createBooking, getMyBookings, getBookings, updateBookingStatus, updateCheckInStatus } = require('../controllers/bookingController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createBooking)
  .get(protect, getBookings);

router.route('/mybookings')
  .get(protect, getMyBookings);

router.route('/:id')
  .put(protect, updateBookingStatus);

router.route('/:id/payment')
  .put(protect, authorizeRoles('admin', 'receptionist'), require('../controllers/bookingController').updateBookingPayment);

module.exports = router;
