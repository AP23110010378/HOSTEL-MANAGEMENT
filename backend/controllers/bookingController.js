const Room = require('../models/Room');
const Booking = require('../models/Booking');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { room, guestName, checkIn, checkOut, nights, totalPrice, paymentStatus } = req.body;
    
    // Check if room is available
    const roomExists = await Room.findById(room);
    if (!roomExists) return res.status(404).json({ message: 'Room not found' });
    if (roomExists.status !== 'available') return res.status(400).json({ message: 'Room is not available' });

    const booking = new Booking({
      bookingId: `BKG-${Date.now()}`,
      user: req.user ? req.user._id : null,
      guestName: guestName || (req.user ? req.user.name : 'Walk-in'),
      room,
      checkIn,
      checkOut,
      nights,
      totalPrice,
      paymentStatus: paymentStatus || 'unpaid',
      status: 'pending'
    });

    const createdBooking = await booking.save();
    
    // Update room status to occupied if it's an immediate booking, otherwise wait for approval/check-in
    // The prompt says "update room status to occupied" on book room
    roomExists.status = 'occupied';
    await roomExists.save();

    res.status(201).json(createdBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('room');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all bookings (Admin/Rec get all, User gets own)
// @route   GET /api/bookings
// @access  Private
const getBookings = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'user') {
      query.user = req.user._id;
    }
    const bookings = await Booking.find(query).populate('user', 'id name email phone').populate('room');
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update booking status
// @route   PUT /api/bookings/:id
// @access  Private
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const currentStatus = booking.status;
    const role = req.user.role;

    // Block changes to completed or cancelled bookings
    if (currentStatus === 'completed' || currentStatus === 'cancelled') {
      return res.status(400).json({ message: 'Cannot update a completed or cancelled booking' });
    }

    // Strict transition rules
    let isValidTransition = false;
    if (currentStatus === 'pending' && status === 'active' && (role === 'admin' || role === 'receptionist')) isValidTransition = true;
    if (currentStatus === 'pending' && status === 'cancelled') isValidTransition = true; // User/admin/receptionist
    if (currentStatus === 'active' && status === 'checked-in' && (role === 'admin' || role === 'receptionist')) isValidTransition = true;
    if (currentStatus === 'checked-in' && status === 'completed' && (role === 'admin' || role === 'receptionist')) isValidTransition = true;

    // Admin override for force cancel
    if (role === 'admin' && status === 'cancelled') isValidTransition = true;

    if (!isValidTransition) {
      return res.status(400).json({ message: `Invalid state transition from ${currentStatus} to ${status} for role ${role}` });
    }

    booking.status = status;
    const updatedBooking = await booking.save();
    
    // Handle room status based on booking status
    const room = await Room.findById(booking.room);
    if (room) {
      if (status === 'completed' || status === 'cancelled') {
        room.status = 'available';
      } else if (status === 'active' || status === 'pending') {
        room.status = 'occupied';
      } else if (status === 'checked-in') {
        room.status = 'checked-in';
      }
      await room.save();
    }

    res.json(updatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update booking payment
// @route   PUT /api/bookings/:id/payment
// @access  Private (Admin/Receptionist)
const updateBookingPayment = async (req, res) => {
  try {
    const { paymentStatus, paymentMethod } = req.body;
    
    if (req.user.role !== 'admin' && req.user.role !== 'receptionist') {
      return res.status(403).json({ message: 'Not authorized to update payment' });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    if (booking.status === 'completed' || booking.status === 'cancelled') {
      return res.status(400).json({ message: 'Cannot update payment for completed or cancelled booking' });
    }

    booking.paymentStatus = paymentStatus || booking.paymentStatus;
    booking.paymentMethod = paymentMethod || booking.paymentMethod;

    const updatedBooking = await booking.save();
    res.json(updatedBooking);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { createBooking, getMyBookings, getBookings, updateBookingStatus, updateBookingPayment };
