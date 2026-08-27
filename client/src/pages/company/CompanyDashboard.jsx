import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const CompanyDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [drives, setDrives] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, drivesRes, appsRes] = await Promise.all([
          api.get('/companies/profile'),
          api.get('/drives'),
          api.get('/applications'),
        ]);
        setProfile(profileRes.data.company);
        setDrives(drivesRes.data.drives);
        setApplicants(appsRes.data.applications);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading dashboard...</div>
      </Navbar>
    );
  }

  const shortlistedCount = applicants.filter((a) => a.status === 'Shortlisted').length;
  const selectedCount = applicants.filter((a) => a.status === 'Selected').length;

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Welcome, {profile?.companyName || 'Company'} 🏢</h1>
      <p className="text-gray-500 mb-6">Manage your placement drives and applicants.</p>

      {error && <Alert type="error" message={error} />}

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card">
          <div className="text-sm text-gray-500">My Drives</div>
          <div className="text-2xl font-bold text-brand-600">{drives.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Total Applicants</div>
          <div className="text-2xl font-bold text-blue-600">{applicants.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Shortlisted</div>
          <div className="text-2xl font-bold text-yellow-600">{shortlistedCount}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Selected</div>
          <div className="text-2xl font-bold text-green-600">{selectedCount}</div>
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">My Placement Drives</h2>
            <Link to="/company/drives" className="btn-secondary btn-sm">
              Manage
            </Link>
          </div>
          {drives.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No drives yet.{' '}
              <Link to="/company/drives" className="text-brand-600 hover:underline">
                Create one
              </Link>
            </p>
          ) : (
            <ul className="space-y-3">
              {drives.slice(0, 5).map((drive) => (
                <li key={drive._id} className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">{drive.jobTitle}</div>
                    <div className="text-gray-500 text-xs">
                      Deadline: {new Date(drive.applicationDeadline).toLocaleDateString()}
                    </div>
                  </div>
                  <span className="badge bg-gray-100 text-gray-700">{drive.openings} openings</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Recent Applicants</h2>
            <Link to="/company/applicants" className="btn-secondary btn-sm">
              View All
            </Link>
          </div>
          {applicants.length === 0 ? (
            <p className="text-gray-500 text-sm">No applicants yet.</p>
          ) : (
            <ul className="space-y-3">
              {applicants.slice(0, 5).map((app) => (
                <li key={app._id} className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">{app.student?.name}</div>
                    <div className="text-gray-500 text-xs">{app.drive?.jobTitle}</div>
                  </div>
                  <span className="badge bg-blue-100 text-blue-800">{app.status}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Navbar>
  );
};

export default CompanyDashboard;
