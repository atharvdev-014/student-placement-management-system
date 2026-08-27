import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';
import StatusBadge from '../../components/StatusBadge';

const StudentApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        const res = await api.get('/applications/my');
        setApplications(res.data.applications);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load applications');
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading applications...</div>
      </Navbar>
    );
  }

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">My Applications</h1>
      <p className="text-gray-500 mb-6">Track the status of your placement applications.</p>

      {error && <Alert type="error" message={error} />}

      {applications.length === 0 ? (
        <div className="card text-center">
          <p className="text-gray-500 mb-3">You haven't applied to any placement drives yet.</p>
          <Link to="/student/drives" className="btn-primary">
            Browse Placement Drives
          </Link>
        </div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead className="bg-gray-50">
              <tr>
                <th>Job Title</th>
                <th>Company</th>
                <th>Location</th>
                <th>Salary</th>
                <th>Deadline</th>
                <th>Applied On</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {applications.map((app) => (
                <tr key={app._id}>
                  <td className="font-medium">{app.drive?.jobTitle}</td>
                  <td>{app.drive?.company?.companyName}</td>
                  <td>{app.drive?.location}</td>
                  <td>{app.drive?.salary}</td>
                  <td>{new Date(app.drive?.applicationDeadline).toLocaleDateString()}</td>
                  <td>{new Date(app.createdAt).toLocaleDateString()}</td>
                  <td>
                    <StatusBadge status={app.status} />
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

export default StudentApplications;
