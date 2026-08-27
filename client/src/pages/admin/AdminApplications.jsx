import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';
import StatusBadge from '../../components/StatusBadge';

const AdminApplications = () => {
  const [applications, setApplications] = useState([]);
  const [drives, setDrives] = useState([]);
  const [selectedDrive, setSelectedDrive] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const fetchDrives = async () => {
    try {
      const res = await api.get('/drives');
      setDrives(res.data.drives);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load drives');
    }
  };

  const fetchApplications = async (driveId) => {
    setLoading(true);
    try {
      const url = driveId ? `/applications?driveId=${driveId}` : '/applications';
      const res = await api.get(url);
      setApplications(res.data.applications);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDrives();
    fetchApplications('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDriveFilter = (e) => {
    const driveId = e.target.value;
    setSelectedDrive(driveId);
    setStatusFilter('');
    fetchApplications(driveId);
  };

  const updateStatus = async (appId, newStatus) => {
    setUpdatingId(appId);
    setSuccess('');
    setError('');
    try {
      await api.patch(`/applications/${appId}/status`, { status: newStatus });
      setApplications((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status: newStatus } : a))
      );
      setSuccess(`Application ${newStatus.toLowerCase()} successfully.`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    } finally {
      setUpdatingId(null);
    }
  };

  // Apply status filter on the client side
  const visibleApplications = statusFilter
    ? applications.filter((a) => a.status === statusFilter)
    : applications;

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Applications</h1>
      <p className="text-gray-500 mb-6">View all applications and update their status.</p>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      {/* Filters */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label">Filter by Drive</label>
            <select value={selectedDrive} onChange={handleDriveFilter} className="input">
              <option value="">All Drives</option>
              {drives.map((drive) => (
                <option key={drive._id} value={drive._id}>
                  {drive.jobTitle} ({drive.company?.companyName})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Filter by Status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="input">
              <option value="">All Statuses</option>
              <option value="Applied">Applied</option>
              <option value="Shortlisted">Shortlisted</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="text-gray-500">Loading applications...</div>
      ) : visibleApplications.length === 0 ? (
        <div className="card text-center text-gray-500">No applications found.</div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead className="bg-gray-50">
              <tr>
                <th>Student</th>
                <th>Department</th>
                <th>CGPA</th>
                <th>Company</th>
                <th>Drive</th>
                <th>Applied On</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {visibleApplications.map((app) => (
                <tr key={app._id}>
                  <td>
                    <div className="font-medium">{app.student?.name}</div>
                    <div className="text-xs text-gray-500">{app.student?.email}</div>
                  </td>
                  <td>{app.student?.department || '-'}</td>
                  <td>{app.student?.cgpa || '-'}</td>
                  <td>{app.company?.companyName || app.drive?.company?.companyName}</td>
                  <td>{app.drive?.jobTitle}</td>
                  <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                  <td>
                    <select
                      value={app.status}
                      onChange={(e) => updateStatus(app._id, e.target.value)}
                      disabled={updatingId === app._id}
                      className="input text-xs py-1 w-32"
                    >
                      <option value="Applied">Applied</option>
                      <option value="Shortlisted">Shortlisted</option>
                      <option value="Selected">Selected</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Navbar>
  );
};

export default AdminApplications;
