const Student = require('../models/Student');
const User = require('../models/User');

// @desc   Get student profile
// @route  GET /api/students/profile
// @access Private (student)
exports.getProfile = async (req, res, next) => {
  try {
    const student = await Student.findOne({ user: req.user.id });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }
    res.json({ success: true, student });
  } catch (error) {
    next(error);
  }
};

// @desc   Update student profile
// @route  PUT /api/students/profile
// @access Private (student)
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, studentId, department, course, cgpa, skills, resumeUrl } = req.body;

    const student = await Student.findOne({ user: req.user.id });
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student profile not found' });
    }

    if (name !== undefined) {
      student.name = name;
      // keep User name in sync
      await User.findByIdAndUpdate(req.user.id, { name });
    }
    if (phone !== undefined) student.phone = phone;
    if (studentId !== undefined) student.studentId = studentId;
    if (department !== undefined) student.department = department;
    if (course !== undefined) student.course = course;
    if (cgpa !== undefined) student.cgpa = cgpa;
    if (skills !== undefined) student.skills = skills;
    if (resumeUrl !== undefined) student.resumeUrl = resumeUrl;

    await student.save();

    res.json({ success: true, student });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all students (admin only)
// @route  GET /api/students
// @access Private (admin)
exports.getAllStudents = async (req, res, next) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json({ success: true, count: students.length, students });
  } catch (error) {
    next(error);
  }
};
