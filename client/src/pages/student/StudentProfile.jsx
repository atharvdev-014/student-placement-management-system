import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const StudentProfile = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    studentId: '',
    department: '',
    course: '',
    cgpa: '',
    skills: '',
    resumeUrl: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/students/profile');
        const s = res.data.student;
        setProfile(s);
        setFormData({
          name: s.name || '',
          phone: s.phone || '',
          studentId: s.studentId || '',
          department: s.department || '',
          course: s.course || '',
          cgpa: s.cgpa || '',
          skills: s.skills || '',
          resumeUrl: s.resumeUrl || '',
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res = await api.put('/students/profile', {
        ...formData,
        cgpa: formData.cgpa === '' ? 0 : Number(formData.cgpa),
      });
      setProfile(res.data.student);
      setSuccess('Profile updated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading profile...</div>
      </Navbar>
    );
  }

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">My Profile</h1>
      <p className="text-gray-500 mb-6">Update your student details. This information is used for eligibility checks.</p>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <form onSubmit={handleSubmit} className="card max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input"
              required
            />
          </div>
          <div>
            <label className="label">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="input"
              placeholder="+91 90000 00000"
            />
          </div>
          <div>
            <label className="label">Student ID</label>
            <input
              type="text"
              name="studentId"
              value={formData.studentId}
              onChange={handleChange}
              className="input"
              placeholder="S2021001"
            />
          </div>
          <div>
            <label className="label">Department</label>
            <input
              type="text"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="input"
              placeholder="IT / CS"
            />
          </div>
          <div>
            <label className="label">Course</label>
            <input
              type="text"
              name="course"
              value={formData.course}
              onChange={handleChange}
              className="input"
              placeholder="BSc IT"
            />
          </div>
          <div>
            <label className="label">CGPA (0-10)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              max="10"
              name="cgpa"
              value={formData.cgpa}
              onChange={handleChange}
              className="input"
              placeholder="8.5"
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Skills (comma separated)</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              className="input"
              placeholder="JavaScript, React, Node.js"
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Resume URL</label>
            <input
              type="text"
              name="resumeUrl"
              value={formData.resumeUrl}
              onChange={handleChange}
              className="input"
              placeholder="https://example.com/resume.pdf"
            />
          </div>
        </div>
        <div className="mt-6">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </Navbar>
  );
};

export default StudentProfile;
