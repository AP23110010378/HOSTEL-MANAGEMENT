const express = require('express');
const router = express.Router();
const { getRooms, getRoomById, createRoom, updateRoom, deleteRoom } = require('../controllers/roomController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.route('/')
  .get(getRooms)
  .post(protect, authorizeRoles('admin'), createRoom);

router.route('/:id')
  .get(getRoomById)
  .put(protect, authorizeRoles('admin', 'receptionist'), updateRoom)
  .delete(protect, authorizeRoles('admin'), deleteRoom);

module.exports = router;
