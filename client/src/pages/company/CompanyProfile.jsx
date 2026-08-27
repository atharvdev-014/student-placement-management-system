import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const CompanyProfile = () => {
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({
    companyName: '',
    phone: '',
    industry: '',
    location: '',
    website: '',
    description: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/companies/profile');
        const c = res.data.company;
        setProfile(c);
        setFormData({
          companyName: c.companyName || '',
          phone: c.phone || '',
          industry: c.industry || '',
          location: c.location || '',
          website: c.website || '',
          description: c.description || '',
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
      const res = await api.put('/companies/profile', formData);
      setProfile(res.data.company);
      setSuccess('Company profile updated successfully!');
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
      <h1 className="text-2xl font-bold mb-1">Company Profile</h1>
      <p className="text-gray-500 mb-6">Update your company information.</p>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <form onSubmit={handleSubmit} className="card max-w-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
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
            <label className="label">Industry</label>
            <input
              type="text"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              className="input"
              placeholder="Software Development"
            />
          </div>
          <div>
            <label className="label">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="input"
              placeholder="Bangalore, India"
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Website</label>
            <input
              type="text"
              name="website"
              value={formData.website}
              onChange={handleChange}
              className="input"
              placeholder="https://example.com"
            />
          </div>
          <div className="md:col-span-2">
            <label className="label">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input"
              rows="4"
              placeholder="Brief description of your company..."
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

export default CompanyProfile;
