const Application = require('../models/Application');
const PlacementDrive = require('../models/PlacementDrive');
const Student = require('../models/Student');
const Company = require('../models/Company');

// @desc   Apply for a placement drive
// @route  POST /api/applications
// @access Private (student)
exports.createApplication = async (req, res, next) => {
  try {
    const { driveId } = req.body;

    if (!driveId) {
      return res.status(400).json({ success: false, message: 'driveId is required' });
    }

    const student = await Student.findOne({ user: req.user.id });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    const drive = await PlacementDrive.findById(driveId);
    if (!drive) {
      return res.status(404).json({ success: false, message: 'Placement drive not found' });
    }

    // Eligibility check
    // 1. CGPA meets minimum
    if (drive.minCgpa && student.cgpa < drive.minCgpa) {
      return res.status(400).json({
        success: false,
        message: `Not eligible: Your CGPA (${student.cgpa}) is below the minimum required (${drive.minCgpa}).`,
      });
    }

    // 2. Department matches (if drive specifies eligible department)
    if (drive.eligibleDepartment && drive.eligibleDepartment.trim() !== '') {
      if (
        !student.department ||
        student.department.trim().toLowerCase() !== drive.eligibleDepartment.trim().toLowerCase()
      ) {
        return res.status(400).json({
          success: false,
          message: `Not eligible: This drive is for ${drive.eligibleDepartment} department only.`,
        });
      }
    }

    // 3. Deadline has not passed
    if (new Date(drive.applicationDeadline) < new Date()) {
      return res.status(400).json({
        success: false,
        message: 'Not eligible: The application deadline has passed.',
      });
    }

    // Prevent duplicate application
    const existingApplication = await Application.findOne({
      student: student._id,
      drive: drive._id,
    });
    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message: 'You have already applied for this placement drive.',
      });
    }

    const application = await Application.create({
      student: student._id,
      drive: drive._id,
      company: drive.company,
      status: 'Applied',
    });

    res.status(201).json({ success: true, application });
  } catch (error) {
    next(error);
  }
};

// @desc   Get my applications (student)
// @route  GET /api/applications/my
// @access Private (student)
exports.getMyApplications = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user.id });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    const applications = await Application.find({ student: student._id })
      .populate('drive', 'jobTitle location salary applicationDeadline company')
      .populate({
        path: 'drive',
        populate: { path: 'company', select: 'companyName' },
      })
      .sort({ createdAt: -1 });

    res.json({ success: true, count: applications.length, applications });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all applications
// @route  GET /api/applications
// @access Private (company sees its applicants, admin sees all)
exports.getApplications = async (req, res, next) => {
  try {
    let applications;

    if (req.user.role === 'company') {
      const company = await Company.findOne({ user: req.user.id });
      if (!company) {
        return res.json({ success: true, count: 0, applications: [] });
      }
      // company sees applications for its drives; optional driveId filter
      const filter = { company: company._id };
      if (req.query.driveId) {
        filter.drive = req.query.driveId;
      }
      applications = await Application.find(filter)
        .populate('student', 'name email phone studentId department course cgpa skills resumeUrl')
        .populate('drive', 'jobTitle')
        .sort({ createdAt: -1 });
    } else if (req.user.role === 'admin') {
      const filter = {};
      if (req.query.driveId) filter.drive = req.query.driveId;
      applications = await Application.find(filter)
        .populate('student', 'name email phone studentId department course cgpa skills resumeUrl')
        .populate('drive', 'jobTitle')
        .populate('company', 'companyName')
        .sort({ createdAt: -1 });
    } else {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.json({ success: true, count: applications.length, applications });
  } catch (error) {
    next(error);
  }
};

// @desc   Update application status
// @route  PATCH /api/applications/:id/status
// @access Private (company owner, admin)
exports.updateStatus = async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!['Applied', 'Shortlisted', 'Rejected', 'Selected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found' });
    }

    // Authorization: company can only update applications for its drives
    if (req.user.role === 'company') {
      const company = await Company.findOne({ user: req.user.id });
      if (!company || application.company.toString() !== company._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not authorized to update this application' });
      }
    }

    application.status = status;
    await application.save();

    res.json({ success: true, application });
  } catch (error) {
    next(error);
  }
};

// @desc   Get admin dashboard statistics
// @route  GET /api/applications/stats
// @access Private (admin)
exports.getStats = async (req, res, next) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalCompanies = await Company.countDocuments();
    const totalDrives = await PlacementDrive.countDocuments();
    const totalApplications = await Application.countDocuments();
    const totalSelected = await Application.countDocuments({ status: 'Selected' });

    res.json({
      success: true,
      stats: {
        totalStudents,
        totalCompanies,
        totalDrives,
        totalApplications,
        totalSelected,
      },
    });
  } catch (error) {
    next(error);
  }
};
