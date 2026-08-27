import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';
import StatusBadge from '../../components/StatusBadge';

const StudentDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [drives, setDrives] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, appsRes, drivesRes] = await Promise.all([
          api.get('/students/profile'),
          api.get('/applications/my'),
          api.get('/drives'),
        ]);
        setProfile(profileRes.data.student);
        setApplications(appsRes.data.applications);
        setDrives(drivesRes.data.drives);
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

  const appliedStatuses = ['Applied', 'Shortlisted', 'Selected', 'Rejected'];
  const selectedCount = applications.filter((a) => a.status === 'Selected').length;
  const shortlistedCount = applications.filter((a) => a.status === 'Shortlisted').length;
  const activeDrives = drives.filter((d) => new Date(d.applicationDeadline) > new Date());

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Welcome, {profile?.name || 'Student'} 👋</h1>
      <p className="text-gray-500 mb-6">Here's an overview of your placement activity.</p>

      {error && <Alert type="error" message={error} />}

      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="card">
          <div className="text-sm text-gray-500">Total Applications</div>
          <div className="text-2xl font-bold text-brand-600">{applications.length}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Shortlisted</div>
          <div className="text-2xl font-bold text-yellow-600">{shortlistedCount}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Selected</div>
          <div className="text-2xl font-bold text-green-600">{selectedCount}</div>
        </div>
        <div className="card">
          <div className="text-sm text-gray-500">Active Drives</div>
          <div className="text-2xl font-bold text-blue-600">{activeDrives.length}</div>
        </div>
      </div>

      {/* Profile summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">My Profile</h2>
            <Link to="/student/profile" className="btn-secondary btn-sm">
              Edit
            </Link>
          </div>
          {profile ? (
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Student ID</dt>
                <dd className="font-medium">{profile.studentId || 'Not set'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Department</dt>
                <dd className="font-medium">{profile.department || 'Not set'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Course</dt>
                <dd className="font-medium">{profile.course || 'Not set'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">CGPA</dt>
                <dd className="font-medium">{profile.cgpa || 'Not set'}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Skills</dt>
                <dd className="font-medium text-right">{profile.skills || 'Not set'}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-gray-500 text-sm">No profile found.</p>
          )}
        </div>

        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold">Recent Applications</h2>
            <Link to="/student/applications" className="btn-secondary btn-sm">
              View All
            </Link>
          </div>
          {applications.length === 0 ? (
            <p className="text-gray-500 text-sm">
              No applications yet.{' '}
              <Link to="/student/drives" className="text-brand-600 hover:underline">
                Browse drives
              </Link>
            </p>
          ) : (
            <ul className="space-y-3">
              {applications.slice(0, 5).map((app) => (
                <li key={app._id} className="flex justify-between items-center text-sm">
                  <div>
                    <div className="font-medium">{app.drive?.jobTitle}</div>
                    <div className="text-gray-500 text-xs">
                      {app.drive?.company?.companyName}
                    </div>
                  </div>
                  <StatusBadge status={app.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Navbar>
  );
};

export default StudentDashboard;
