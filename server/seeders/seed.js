/**
 * Seed Script - Student Placement Management System
 * Creates demo accounts, students, companies, placement drives and applications.
 *
 * Run with: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const User = require('../models/User');
const Student = require('../models/Student');
const Company = require('../models/Company');
const PlacementDrive = require('../models/PlacementDrive');
const Application = require('../models/Application');

const seed = async () => {
  try {
    await connectDB();

    console.log('🌱 Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Student.deleteMany({}),
      Company.deleteMany({}),
      PlacementDrive.deleteMany({}),
      Application.deleteMany({}),
    ]);

    const salt = await bcrypt.genSalt(10);
    const hash = (pw) => bcrypt.hash(pw, salt);

    // ---------- Admin ----------
    const adminPassword = await hash('admin123');
    const adminUser = await User.create({
      name: 'Placement Officer',
      email: 'admin@college.edu',
      password: adminPassword,
      role: 'admin',
    });
    console.log('✅ Admin created');

    // ---------- Companies ----------
    const companyPassword = await hash('company123');

    const company1User = await User.create({
      name: 'TechNova Solutions',
      email: 'technova@company.com',
      password: companyPassword,
      role: 'company',
    });
    const company1 = await Company.create({
      user: company1User._id,
      companyName: 'TechNova Solutions',
      email: 'technova@company.com',
      phone: '+91 98765 43210',
      industry: 'Software Development',
      location: 'Bangalore, India',
      website: 'https://technova.example.com',
      description: 'A leading software development company specializing in web and mobile applications.',
    });

    const company2User = await User.create({
      name: 'DataWorks Analytics',
      email: 'dataworks@company.com',
      password: companyPassword,
      role: 'company',
    });
    const company2 = await Company.create({
      user: company2User._id,
      companyName: 'DataWorks Analytics',
      email: 'dataworks@company.com',
      phone: '+91 98765 11111',
      industry: 'Data Analytics',
      location: 'Mumbai, India',
      website: 'https://dataworks.example.com',
      description: 'Data analytics and business intelligence firm helping enterprises make data-driven decisions.',
    });
    console.log('✅ Companies created (2)');

    // ---------- Students ----------
    const studentPassword = await hash('student123');

    const studentData = [
      {
        name: 'Aarav Sharma',
        email: 'aarav@student.com',
        phone: '+91 90000 11111',
        studentId: 'S2021001',
        department: 'IT',
        course: 'BSc IT',
        cgpa: 8.5,
        skills: 'JavaScript, React, Node.js, MongoDB',
        resumeUrl: 'https://example.com/resume/aarav.pdf',
      },
      {
        name: 'Diya Patel',
        email: 'diya@student.com',
        phone: '+91 90000 22222',
        studentId: 'S2021002',
        department: 'IT',
        course: 'BSc IT',
        cgpa: 9.1,
        skills: 'Python, Data Analysis, SQL, Machine Learning',
        resumeUrl: 'https://example.com/resume/diya.pdf',
      },
      {
        name: 'Rohan Verma',
        email: 'rohan@student.com',
        phone: '+91 90000 33333',
        studentId: 'S2021003',
        department: 'CS',
        course: 'BSc CS',
        cgpa: 7.2,
        skills: 'Java, Spring Boot, MySQL',
        resumeUrl: 'https://example.com/resume/rohan.pdf',
      },
      {
        name: 'Ananya Iyer',
        email: 'ananya@student.com',
        phone: '+91 90000 44444',
        studentId: 'S2021004',
        department: 'IT',
        course: 'BSc IT',
        cgpa: 8.8,
        skills: 'HTML, CSS, JavaScript, React',
        resumeUrl: 'https://example.com/resume/ananya.pdf',
      },
      {
        name: 'Karan Mehta',
        email: 'karan@student.com',
        phone: '+91 90000 55555',
        studentId: 'S2021005',
        department: 'IT',
        course: 'BSc IT',
        cgpa: 6.5,
        skills: 'PHP, Laravel, MySQL',
        resumeUrl: 'https://example.com/resume/karan.pdf',
      },
    ];

    const students = [];
    for (const s of studentData) {
      const user = await User.create({
        name: s.name,
        email: s.email,
        password: studentPassword,
        role: 'student',
      });
      const student = await Student.create({ user: user._id, ...s });
      students.push(student);
    }
    console.log('✅ Students created (5)');

    // ---------- Placement Drives ----------
    // Deadline set in the future relative to seed run
    const futureDate = (days) => new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const pastDate = (days) => new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const drive1 = await PlacementDrive.create({
      company: company1._id,
      createdBy: company1User._id,
      jobTitle: 'Junior Software Developer',
      jobDescription: 'Work on full-stack web applications using React and Node.js. Freshers welcome.',
      salary: '4.5 LPA',
      location: 'Bangalore, India',
      minCgpa: 7.0,
      eligibleDepartment: 'IT',
      applicationDeadline: futureDate(30),
      openings: 5,
    });

    const drive2 = await PlacementDrive.create({
      company: company2._id,
      createdBy: company2User._id,
      jobTitle: 'Data Analyst Trainee',
      jobDescription: 'Analyze business data, build dashboards, and support BI reporting.',
      salary: '5.0 LPA',
      location: 'Mumbai, India',
      minCgpa: 8.0,
      eligibleDepartment: 'IT',
      applicationDeadline: futureDate(20),
      openings: 3,
    });

    const drive3 = await PlacementDrive.create({
      company: company1._id,
      createdBy: company1User._id,
      jobTitle: 'Frontend Developer Intern',
      jobDescription: '6-month internship building responsive UI with React and Tailwind CSS.',
      salary: '25,000/month',
      location: 'Remote',
      minCgpa: 6.0,
      eligibleDepartment: 'IT',
      applicationDeadline: futureDate(15),
      openings: 2,
    });
    console.log('✅ Placement drives created (3)');

    // ---------- Applications ----------
    // students[0] Aarav (CGPA 8.5, IT) -> drive1 (min 7.0, IT)
    await Application.create({
      student: students[0]._id,
      drive: drive1._id,
      company: company1._id,
      status: 'Shortlisted',
    });
    // students[1] Diya (CGPA 9.1, IT) -> drive1
    await Application.create({
      student: students[1]._id,
      drive: drive1._id,
      company: company1._id,
      status: 'Selected',
    });
    // students[3] Ananya (CGPA 8.8, IT) -> drive1
    await Application.create({
      student: students[3]._id,
      drive: drive1._id,
      company: company1._id,
      status: 'Applied',
    });
    // students[1] Diya (CGPA 9.1, IT) -> drive2 (min 8.0, IT)
    await Application.create({
      student: students[1]._id,
      drive: drive2._id,
      company: company2._id,
      status: 'Shortlisted',
    });
    // students[0] Aarav (CGPA 8.5, IT) -> drive2
    await Application.create({
      student: students[0]._id,
      drive: drive2._id,
      company: company2._id,
      status: 'Applied',
    });
    // students[3] Ananya -> drive3 (min 6.0, IT)
    await Application.create({
      student: students[3]._id,
      drive: drive3._id,
      company: company1._id,
      status: 'Applied',
    });
    console.log('✅ Applications created (6)');

    console.log('\n🎉 Seed completed successfully!\n');
    console.log('================ DEMO LOGIN CREDENTIALS ================');
    console.log('Admin / Placement Officer:');
    console.log('  Email:    admin@college.edu');
    console.log('  Password: admin123');
    console.log('');
    console.log('Company 1 (TechNova Solutions):');
    console.log('  Email:    technova@company.com');
    console.log('  Password: company123');
    console.log('');
    console.log('Company 2 (DataWorks Analytics):');
    console.log('  Email:    dataworks@company.com');
    console.log('  Password: company123');
    console.log('');
    console.log('Student 1 (Aarav Sharma):');
    console.log('  Email:    aarav@student.com');
    console.log('  Password: student123');
    console.log('');
    console.log('Student 2 (Diya Patel):');
    console.log('  Email:    diya@student.com');
    console.log('  Password: student123');
    console.log('');
    console.log('Student 3 (Rohan Verma - CS dept):');
    console.log('  Email:    rohan@student.com');
    console.log('  Password: student123');
    console.log('');
    console.log('Student 4 (Ananya Iyer):');
    console.log('  Email:    ananya@student.com');
    console.log('  Password: student123');
    console.log('');
    console.log('Student 5 (Karan Mehta - CGPA 6.5):');
    console.log('  Email:    karan@student.com');
    console.log('  Password: student123');
    console.log('=======================================================\n');

    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    mongoose.connection.close();
    process.exit(1);
  }
};

seed();
