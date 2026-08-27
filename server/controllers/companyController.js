const Company = require('../models/Company');
const User = require('../models/User');

// @desc   Get company profile
// @route  GET /api/companies/profile
// @access Private (company)
exports.getProfile = async (req, res, next) => {
  try {
    const company = await Company.findOne({ user: req.user.id });
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company profile not found' });
    }
    res.json({ success: true, company });
  } catch (error) {
    next(error);
  }
};

// @desc   Update company profile
// @route  PUT /api/companies/profile
// @access Private (company)
exports.updateProfile = async (req, res, next) => {
  try {
    const { companyName, phone, industry, location, website, description } = req.body;

    const company = await Company.findOne({ user: req.user.id });
    if (!company) {
      return res.status(404).json({ success: false, message: 'Company profile not found' });
    }

    if (companyName !== undefined) {
      company.companyName = companyName;
      await User.findByIdAndUpdate(req.user.id, { name: companyName });
    }
    if (phone !== undefined) company.phone = phone;
    if (industry !== undefined) company.industry = industry;
    if (location !== undefined) company.location = location;
    if (website !== undefined) company.website = website;
    if (description !== undefined) company.description = description;

    await company.save();

    res.json({ success: true, company });
  } catch (error) {
    next(error);
  }
};

// @desc   Get all companies (admin only)
// @route  GET /api/companies
// @access Private (admin)
exports.getAllCompanies = async (req, res, next) => {
  try {
    const companies = await Company.find().sort({ createdAt: -1 });
    res.json({ success: true, count: companies.length, companies });
  } catch (error) {
    next(error);
  }
};
