import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const emptyForm = {
  companyId: '',
  jobTitle: '',
  jobDescription: '',
  salary: '',
  location: '',
  minCgpa: '',
  eligibleDepartment: '',
  applicationDeadline: '',
  openings: '',
};

const AdminDrives = () => {
  const [drives, setDrives] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);

  const fetchData = async () => {
    try {
      const [drivesRes, companiesRes] = await Promise.all([
        api.get('/drives'),
        api.get('/companies'),
      ]);
      setDrives(drivesRes.data.drives);
      setCompanies(companiesRes.data.companies);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (drive) => {
    setEditingId(drive._id);
    setFormData({
      companyId: drive.company?._id || '',
      jobTitle: drive.jobTitle || '',
      jobDescription: drive.jobDescription || '',
      salary: drive.salary || '',
      location: drive.location || '',
      minCgpa: drive.minCgpa || '',
      eligibleDepartment: drive.eligibleDepartment || '',
      applicationDeadline: drive.applicationDeadline
        ? new Date(drive.applicationDeadline).toISOString().slice(0, 10)
        : '',
      openings: drive.openings || '',
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (driveId) => {
    if (!window.confirm('Are you sure you want to delete this placement drive?')) return;
    try {
      await api.delete(`/drives/${driveId}`);
      setSuccess('Drive deleted successfully!');
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete drive');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    if (!formData.companyId && !editingId) {
      setError('Please select a company');
      setSaving(false);
      return;
    }

    const payload = {
      ...formData,
      minCgpa: formData.minCgpa === '' ? 0 : Number(formData.minCgpa),
      openings: formData.openings === '' ? 1 : Number(formData.openings),
    };

    try {
      if (editingId) {
        await api.put(`/drives/${editingId}`, payload);
        setSuccess('Drive updated successfully!');
      } else {
        await api.post('/drives', payload);
        setSuccess('Drive created successfully!');
      }
      resetForm();
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save drive');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading drives...</div>
      </Navbar>
    );
  }

  return (
    <Navbar>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold mb-1">Placement Drives</h1>
          <p className="text-gray-500">Create, edit, and delete placement drives.</p>
        </div>
        {!showForm && (
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="btn-primary"
          >
            + New Drive
          </button>
        )}
      </div>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      {showForm && (
        <form onSubmit={handleSubmit} className="card mb-6">
          <h2 className="text-lg font-semibold mb-4">
            {editingId ? 'Edit Placement Drive' : 'Create New Placement Drive'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="label">Company *</label>
              <select
                name="companyId"
                value={formData.companyId}
                onChange={handleChange}
                className="input"
                required={!editingId}
                disabled={!!editingId}
              >
                <option value="">Select a company</option>
                {companies.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.companyName}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Job Title *</label>
              <input
                type="text"
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                className="input"
                required
                placeholder="Junior Software Developer"
              />
            </div>
            <div>
              <label className="label">Salary / Package</label>
              <input
                type="text"
                name="salary"
                value={formData.salary}
                onChange={handleChange}
                className="input"
                placeholder="4.5 LPA"
              />
            </div>
            <div className="md:col-span-2">
              <label className="label">Job Description</label>
              <textarea
                name="jobDescription"
                value={formData.jobDescription}
                onChange={handleChange}
                className="input"
                rows="3"
                placeholder="Describe the role..."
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
            <div>
              <label className="label">Minimum CGPA</label>
              <input
                type="number"
                step="0.01"
                min="0"
                max="10"
                name="minCgpa"
                value={formData.minCgpa}
                onChange={handleChange}
                className="input"
                placeholder="7.0"
              />
            </div>
            <div>
              <label className="label">Eligible Department</label>
              <input
                type="text"
                name="eligibleDepartment"
                value={formData.eligibleDepartment}
                onChange={handleChange}
                className="input"
                placeholder="IT (leave empty for any)"
              />
            </div>
            <div>
              <label className="label">Number of Openings</label>
              <input
                type="number"
                min="1"
                name="openings"
                value={formData.openings}
                onChange={handleChange}
                className="input"
                placeholder="5"
              />
            </div>
            <div className="md:col-span-2">
              <label className="label">Application Deadline *</label>
              <input
                type="date"
                name="applicationDeadline"
                value={formData.applicationDeadline}
                onChange={handleChange}
                className="input"
                required
              />
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : editingId ? 'Update Drive' : 'Create Drive'}
            </button>
            <button type="button" onClick={resetForm} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      )}

      {drives.length === 0 && !showForm ? (
        <div className="card text-center text-gray-500">
          No placement drives yet. Click "New Drive" to create one.
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead className="bg-gray-50">
              <tr>
                <th>Company</th>
                <th>Job Title</th>
                <th>Salary</th>
                <th>Location</th>
                <th>Min CGPA</th>
                <th>Dept</th>
                <th>Openings</th>
                <th>Deadline</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {drives.map((drive) => {
                const deadlinePassed = new Date(drive.applicationDeadline) < new Date();
                return (
                  <tr key={drive._id}>
                    <td>{drive.company?.companyName}</td>
                    <td className="font-medium">{drive.jobTitle}</td>
                    <td>{drive.salary}</td>
                    <td>{drive.location}</td>
                    <td>{drive.minCgpa}</td>
                    <td>{drive.eligibleDepartment || 'Any'}</td>
                    <td>{drive.openings}</td>
                    <td>
                      <span className={deadlinePassed ? 'text-red-600' : ''}>
                        {new Date(drive.applicationDeadline).toLocaleDateString()}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-1">
                        <button onClick={() => handleEdit(drive)} className="btn-secondary btn-sm">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(drive._id)} className="btn-danger btn-sm">
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Navbar>
  );
};

export default AdminDrives;
