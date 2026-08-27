const express = require('express');
const router = express.Router();
const {
  createApplication,
  getMyApplications,
  getApplications,
  updateStatus,
  getStats,
} = require('../controllers/applicationController');
const { protect, authorize } = require('../middleware/auth');

// All routes protected
router.use(protect);

// Admin statistics (placed before :id to avoid route conflict)
router.get('/stats', authorize('admin'), getStats);

// Student applies for a drive
router.post('/', authorize('student'), createApplication);

// Student views own applications
router.get('/my', authorize('student'), getMyApplications);

// Company/Admin view applications
router.get('/', authorize('company', 'admin'), getApplications);

// Company/Admin update application status
router.patch('/:id/status', authorize('company', 'admin'), updateStatus);

module.exports = router;
