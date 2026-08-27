import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';
import StatusBadge from '../../components/StatusBadge';

const CompanyApplicants = () => {
  const [applications, setApplications] = useState([]);
  const [drives, setDrives] = useState([]);
  const [selectedDrive, setSelectedDrive] = useState('');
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
      setError(err.response?.data?.message || 'Failed to load applicants');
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

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Applicants</h1>
      <p className="text-gray-500 mb-6">Review applicants and update their status.</p>

      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      {/* Filter by drive */}
      <div className="card mb-6">
        <label className="label">Filter by Placement Drive</label>
        <select value={selectedDrive} onChange={handleDriveFilter} className="input max-w-md">
          <option value="">All Drives</option>
          {drives.map((drive) => (
            <option key={drive._id} value={drive._id}>
              {drive.jobTitle}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-gray-500">Loading applicants...</div>
      ) : applications.length === 0 ? (
        <div className="card text-center text-gray-500">No applicants found.</div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead className="bg-gray-50">
              <tr>
                <th>Student</th>
                <th>Department</th>
                <th>CGPA</th>
                <th>Skills</th>
                <th>Drive</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app._id}>
                  <td>
                    <div className="font-medium">{app.student?.name}</div>
                    <div className="text-xs text-gray-500">{app.student?.email}</div>
                    <div className="text-xs text-gray-500">{app.student?.phone}</div>
                  </td>
                  <td>{app.student?.department || '-'}</td>
                  <td>{app.student?.cgpa || '-'}</td>
                  <td className="max-w-xs">
                    <div className="truncate" title={app.student?.skills}>
                      {app.student?.skills || '-'}
                    </div>
                  </td>
                  <td>{app.drive?.jobTitle}</td>
                  <td>
                    <StatusBadge status={app.status} />
                  </td>
                  <td>
                    <div className="flex flex-col gap-1">
                      <button
                        onClick={() => updateStatus(app._id, 'Shortlisted')}
                        disabled={updatingId === app._id}
                        className="btn-sm bg-yellow-100 text-yellow-800 hover:bg-yellow-200 rounded px-2 py-1 text-xs"
                      >
                        Shortlist
                      </button>
                      <button
                        onClick={() => updateStatus(app._id, 'Selected')}
                        disabled={updatingId === app._id}
                        className="btn-sm bg-green-100 text-green-800 hover:bg-green-200 rounded px-2 py-1 text-xs"
                      >
                        Select
                      </button>
                      <button
                        onClick={() => updateStatus(app._id, 'Rejected')}
                        disabled={updatingId === app._id}
                        className="btn-sm bg-red-100 text-red-800 hover:bg-red-200 rounded px-2 py-1 text-xs"
                      >
                        Reject
                      </button>
                    </div>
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

export default CompanyApplicants;
