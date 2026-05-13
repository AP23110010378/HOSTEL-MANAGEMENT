const mongoose = require('mongoose');

const roomSchema = new mongoose.Schema({
  roomNumber: { type: String, required: true, unique: true },
  type: { type: String, enum: ['single', 'double', 'dormitory', 'deluxe', 'suite'], required: true },
  price: { type: Number, required: true },
  floor: { type: String, required: true },
  capacity: { type: Number, required: true },
  amenities: [{ type: String }],
  status: { type: String, enum: ['available', 'occupied', 'maintenance', 'checked-in'], default: 'available' },
  bedType: { type: String, enum: ['bunk bed', 'single bed', 'double bed', 'shared dorm'], required: true },
  genderPreference: { type: String, enum: ['mixed', 'male only', 'female only'], default: 'mixed' },
  checkInTime: { type: String, default: '12:00 PM' },
  checkOutTime: { type: String, default: '11:00 AM' },
  minimumStay: { type: Number, default: 1 },
  totalBeds: { type: Number, required: true }
}, {
  timestamps: true
});

module.exports = mongoose.model('Room', roomSchema);
