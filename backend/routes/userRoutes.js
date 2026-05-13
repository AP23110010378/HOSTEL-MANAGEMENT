const express = require('express');
const router = express.Router();
const { getUsers, createReceptionist } = require('../controllers/userController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, authorizeRoles('admin'), getUsers);

router.route('/staff')
  .post(protect, authorizeRoles('admin'), createReceptionist);

router.route('/profile')
  .put(protect, require('../controllers/userController').updateProfile);

router.route('/change-password')
  .put(protect, require('../controllers/userController').changePassword);

router.route('/:id')
  .delete(protect, authorizeRoles('admin'), require('../controllers/userController').deleteUser);

router.route('/:id/status')
  .put(protect, authorizeRoles('admin'), require('../controllers/userController').updateUserStatus);

module.exports = router;
