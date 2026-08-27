const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getAllCompanies } = require('../controllers/companyController');
const { protect, authorize } = require('../middleware/auth');

// Company routes
router.get('/profile', protect, authorize('company'), getProfile);
router.put('/profile', protect, authorize('company'), updateProfile);

// Admin route to view all companies
router.get('/', protect, authorize('admin'), getAllCompanies);

module.exports = router;
