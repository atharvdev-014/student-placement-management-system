const express = require('express');
const router = express.Router();
const {
  getDrives,
  getDrive,
  createDrive,
  updateDrive,
  deleteDrive,
} = require('../controllers/driveController');
const { protect, authorize } = require('../middleware/auth');

// All routes protected
router.use(protect);

router.route('/').get(getDrives).post(authorize('company', 'admin'), createDrive);
router.route('/:id').get(getDrive).put(authorize('company', 'admin'), updateDrive).delete(authorize('company', 'admin'), deleteDrive);

module.exports = router;
