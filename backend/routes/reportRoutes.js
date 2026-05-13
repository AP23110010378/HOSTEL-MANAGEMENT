const express = require('express');
const router = express.Router();
const { getReports } = require('../controllers/reportController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

router.route('/')
  .get(protect, authorizeRoles('admin'), getReports);

module.exports = router;
