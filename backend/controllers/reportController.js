const Booking = require('../models/Booking');
const Room = require('../models/Room');

// @desc    Get dashboard reports
// @route   GET /api/reports
// @access  Private/Admin
const getReports = async (req, res) => {
  try {
    const totalRooms = await Room.countDocuments();
    const occupiedRooms = await Room.countDocuments({ status: 'occupied' });
    const availableRooms = await Room.countDocuments({ status: 'available' });
    
    const bookings = await Booking.find({});
    
    const totalRevenue = bookings
      .filter(b => b.paymentStatus === 'paid')
      .reduce((sum, b) => sum + b.totalPrice, 0);
      
    res.json({
      occupancy: {
        totalRooms,
        occupiedRooms,
        availableRooms,
        rate: totalRooms ? ((occupiedRooms / totalRooms) * 100).toFixed(1) : 0
      },
      revenue: {
        totalRevenue
      },
      bookings: {
        total: bookings.length,
        active: bookings.filter(b => b.status === 'active').length,
        pending: bookings.filter(b => b.status === 'pending').length,
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getReports };
