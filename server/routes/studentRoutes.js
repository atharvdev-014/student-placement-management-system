const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getAllStudents } = require('../controllers/studentController');
const { protect, authorize } = require('../middleware/auth');

// Student routes
router.get('/profile', protect, authorize('student'), getProfile);
router.put('/profile', protect, authorize('student'), updateProfile);

// Admin route to view all students
router.get('/', protect, authorize('admin'), getAllStudents);

module.exports = router;
