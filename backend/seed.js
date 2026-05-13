const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Room = require('./models/Room');
const Booking = require('./models/Booking');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected for Seeding');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

const importData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Room.deleteMany();
    await Booking.deleteMany();

    // 1. Seed Users
    const usersToCreate = [
      { name: 'Master Admin', email: 'admin@stayhub.com', password: 'admin123', phone: '1234567890', role: 'admin', status: 'active' },
      { name: 'Desk Receptionist', email: 'reception@stayhub.com', password: 'staff123', phone: '0987654321', role: 'receptionist', status: 'active' },
      { name: 'User One', email: 'user1@stayhub.com', password: 'user123', phone: '1112223333', role: 'user', status: 'active' },
      { name: 'User Two', email: 'user2@stayhub.com', password: 'user123', phone: '4445556666', role: 'user', status: 'active' },
      { name: 'User Three', email: 'user3@stayhub.com', password: 'user123', phone: '7778889999', role: 'user', status: 'active' }
    ];

    const createdUsers = await User.create(usersToCreate);
    const user1 = createdUsers[2];
    const user2 = createdUsers[3];
    const user3 = createdUsers[4];

    // 2. Seed Rooms (INR prices)
    const roomsToCreate = [
      { roomNumber: '101', type: 'single', price: 800, floor: '1st', capacity: 1, amenities: ['WiFi', 'AC', 'Locker'], status: 'available', bedType: 'single bed', genderPreference: 'mixed', totalBeds: 1, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '102', type: 'double', price: 1200, floor: '1st', capacity: 2, amenities: ['WiFi', 'AC', 'TV', 'Hot Water'], status: 'occupied', bedType: 'double bed', genderPreference: 'mixed', totalBeds: 2, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '103', type: 'single', price: 800, floor: '1st', capacity: 1, amenities: ['WiFi', 'AC', 'Locker'], status: 'available', bedType: 'single bed', genderPreference: 'mixed', totalBeds: 1, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '201', type: 'deluxe', price: 2000, floor: '2nd', capacity: 2, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Laundry'], status: 'checked-in', bedType: 'double bed', genderPreference: 'mixed', totalBeds: 2, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '202', type: 'suite', price: 3500, floor: '2nd', capacity: 4, amenities: ['WiFi', 'AC', 'TV', 'Kitchen', 'Jacuzzi', 'Common Kitchen'], status: 'available', bedType: 'double bed', genderPreference: 'mixed', totalBeds: 4, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '203', type: 'double', price: 1200, floor: '2nd', capacity: 2, amenities: ['WiFi', 'AC', 'TV', 'Hot Water'], status: 'occupied', bedType: 'double bed', genderPreference: 'mixed', totalBeds: 2, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '301', type: 'dormitory', price: 400, floor: '3rd', capacity: 6, amenities: ['WiFi', 'Lockers', 'Hot Water', 'Laundry'], status: 'available', bedType: 'bunk bed', genderPreference: 'mixed', totalBeds: 6, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '302', type: 'dormitory', price: 400, floor: '3rd', capacity: 6, amenities: ['WiFi', 'Lockers', 'Hot Water', 'Laundry'], status: 'available', bedType: 'bunk bed', genderPreference: 'mixed', totalBeds: 6, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 },
      { roomNumber: '303', type: 'deluxe', price: 2000, floor: '3rd', capacity: 2, amenities: ['WiFi', 'AC', 'TV', 'Mini Bar', 'Laundry'], status: 'available', bedType: 'double bed', genderPreference: 'mixed', totalBeds: 2, checkInTime: '12:00 PM', checkOutTime: '11:00 AM', minimumStay: 1 }
    ];

    const createdRooms = await Room.create(roomsToCreate);

    // 3. Seed Bookings
    const today = new Date();
    const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
    const nextWeek = new Date(today); nextWeek.setDate(nextWeek.getDate() + 7);
    const lastWeek = new Date(today); lastWeek.setDate(lastWeek.getDate() - 7);

    const bookingsToCreate = [
      {
        bookingId: 'BKG-1001',
        user: user1._id,
        room: createdRooms[1]._id, // 102 Double (Occupied)
        guestName: user1.name,
        checkIn: today,
        checkOut: tomorrow,
        nights: 1,
        totalPrice: 1200,
        status: 'active',
        paymentStatus: 'unpaid',
        paymentMethod: 'cash'
      },
      {
        bookingId: 'BKG-1002',
        user: user2._id,
        room: createdRooms[5]._id, // 203 Double (Occupied)
        guestName: user2.name,
        checkIn: today,
        checkOut: nextWeek,
        nights: 7,
        totalPrice: 8400,
        status: 'active',
        paymentStatus: 'unpaid',
        paymentMethod: 'cash'
      },
      {
        bookingId: 'BKG-1003',
        user: user1._id,
        room: createdRooms[0]._id, // 101 Single
        guestName: user1.name,
        checkIn: nextWeek,
        checkOut: new Date(nextWeek.getTime() + (2 * 24 * 60 * 60 * 1000)), // +2 days
        nights: 2,
        totalPrice: 1600,
        status: 'pending',
        paymentStatus: 'unpaid',
        paymentMethod: 'cash'
      },
      {
        bookingId: 'BKG-1004',
        user: user2._id,
        room: createdRooms[4]._id, // 202 Suite
        guestName: user2.name,
        checkIn: lastWeek,
        checkOut: today,
        nights: 7,
        totalPrice: 24500,
        status: 'completed',
        paymentStatus: 'paid',
        paymentMethod: 'card'
      },
      {
        bookingId: 'BKG-1005',
        user: user3._id,
        room: createdRooms[8]._id, // 303 Deluxe
        guestName: user3.name,
        checkIn: tomorrow,
        checkOut: nextWeek,
        nights: 6,
        totalPrice: 12000,
        status: 'cancelled',
        paymentStatus: 'unpaid',
        paymentMethod: 'cash'
      },
      {
        bookingId: 'BKG-1006',
        user: user3._id,
        room: createdRooms[3]._id, // 201 Deluxe
        guestName: user3.name,
        checkIn: today,
        checkOut: tomorrow,
        nights: 1,
        totalPrice: 2000,
        status: 'checked-in',
        paymentStatus: 'paid',
        paymentMethod: 'upi'
      }
    ];

    await Booking.create(bookingsToCreate);

    console.log('✅ Data Imported Successfully!');
    process.exit();
  } catch (error) {
    console.error('❌ Error with data import:', error);
    process.exit(1);
  }
};

importData();
