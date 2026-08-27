const PlacementDrive = require('../models/PlacementDrive');
const Company = require('../models/Company');

// @desc   Get all placement drives
// @route  GET /api/drives
// @access Private (any logged in user)
exports.getDrives = async (req, res, next) => {
  try {
    let drives;
    const userRole = req.user.role;

    if (userRole === 'company') {
      // company sees only its own drives
      const company = await Company.findOne({ user: req.user.id });
      if (!company) {
        return res.json({ success: true, count: 0, drives: [] });
      }
      drives = await PlacementDrive.find({ company: company._id })
        .populate('company', 'companyName industry location')
        .sort({ createdAt: -1 });
    } else {
      // student and admin see all drives
      drives = await PlacementDrive.find()
        .populate('company', 'companyName industry location')
        .sort({ createdAt: -1 });
    }

    res.json({ success: true, count: drives.length, drives });
  } catch (error) {
    next(error);
  }
};

// @desc   Get single placement drive
// @route  GET /api/drives/:id
// @access Private
exports.getDrive = async (req, res, next) => {
  try {
    const drive = await PlacementDrive.findById(req.params.id).populate(
      'company',
      'companyName industry location website description'
    );
    if (!drive) {
      return res.status(404).json({ success: false, message: 'Placement drive not found' });
    }
    res.json({ success: true, drive });
  } catch (error) {
    next(error);
  }
};

// @desc   Create placement drive
// @route  POST /api/drives
// @access Private (company, admin)
exports.createDrive = async (req, res, next) => {
  try {
    const {
      jobTitle,
      jobDescription,
      salary,
      location,
      minCgpa,
      eligibleDepartment,
      applicationDeadline,
      openings,
    } = req.body;

    if (!jobTitle || !applicationDeadline) {
      return res.status(400).json({
        success: false,
        message: 'Job title and application deadline are required',
      });
    }

    let companyId;

    if (req.user.role === 'company') {
      const company = await Company.findOne({ user: req.user.id });
      if (!company) {
        return res.status(404).json({ success: false, message: 'Company profile not found' });
      }
      companyId = company._id;
    } else if (req.user.role === 'admin') {
      // admin must pass companyId in body
      companyId = req.body.companyId;
      if (!companyId) {
        return res.status(400).json({ success: false, message: 'companyId is required for admin' });
      }
    }

    const drive = await PlacementDrive.create({
      company: companyId,
      createdBy: req.user.id,
      jobTitle,
      jobDescription,
      salary,
      location,
      minCgpa: minCgpa || 0,
      eligibleDepartment: eligibleDepartment || '',
      applicationDeadline,
      openings: openings || 1,
    });

    await drive.populate('company', 'companyName industry location');

    res.status(201).json({ success: true, drive });
  } catch (error) {
    next(error);
  }
};

// @desc   Update placement drive
// @route  PUT /api/drives/:id
// @access Private (company owner, admin)
exports.updateDrive = async (req, res, next) => {
  try {
    let drive = await PlacementDrive.findById(req.params.id);
    if (!drive) {
      return res.status(404).json({ success: false, message: 'Placement drive not found' });
    }

    // Authorization: company can only update its own drives
    if (req.user.role === 'company') {
      const company = await Company.findOne({ user: req.user.id });
      if (!company || drive.company.toString() !== company._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not authorized to update this drive' });
      }
    }

    const {
      jobTitle,
      jobDescription,
      salary,
      location,
      minCgpa,
      eligibleDepartment,
      applicationDeadline,
      openings,
      active,
    } = req.body;

    if (jobTitle !== undefined) drive.jobTitle = jobTitle;
    if (jobDescription !== undefined) drive.jobDescription = jobDescription;
    if (salary !== undefined) drive.salary = salary;
    if (location !== undefined) drive.location = location;
    if (minCgpa !== undefined) drive.minCgpa = minCgpa;
    if (eligibleDepartment !== undefined) drive.eligibleDepartment = eligibleDepartment;
    if (applicationDeadline !== undefined) drive.applicationDeadline = applicationDeadline;
    if (openings !== undefined) drive.openings = openings;
    if (active !== undefined) drive.active = active;

    await drive.save();
    await drive.populate('company', 'companyName industry location');

    res.json({ success: true, drive });
  } catch (error) {
    next(error);
  }
};

// @desc   Delete placement drive
// @route  DELETE /api/drives/:id
// @access Private (company owner, admin)
exports.deleteDrive = async (req, res, next) => {
  try {
    const drive = await PlacementDrive.findById(req.params.id);
    if (!drive) {
      return res.status(404).json({ success: false, message: 'Placement drive not found' });
    }

    // Authorization: company can only delete its own drives
    if (req.user.role === 'company') {
      const company = await Company.findOne({ user: req.user.id });
      if (!company || drive.company.toString() !== company._id.toString()) {
        return res.status(403).json({ success: false, message: 'Not authorized to delete this drive' });
      }
    }

    await drive.deleteOne();
    res.json({ success: true, message: 'Placement drive deleted' });
  } catch (error) {
    next(error);
  }
};
