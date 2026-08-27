import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/applications/stats');
        setStats(res.data.stats);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading dashboard...</div>
      </Navbar>
    );
  }

  const cards = [
    { label: 'Total Students', value: stats?.totalStudents, to: '/admin/students', color: 'text-brand-600', icon: '🎓' },
    { label: 'Total Companies', value: stats?.totalCompanies, to: '/admin/companies', color: 'text-blue-600', icon: '🏢' },
    { label: 'Placement Drives', value: stats?.totalDrives, to: '/admin/drives', color: 'text-purple-600', icon: '📋' },
    { label: 'Total Applications', value: stats?.totalApplications, to: '/admin/applications', color: 'text-yellow-600', icon: '📝' },
    { label: 'Selected Students', value: stats?.totalSelected, to: '/admin/applications', color: 'text-green-600', icon: '✅' },
  ];

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Admin Dashboard</h1>
      <p className="text-gray-500 mb-6">Placement Officer overview and management.</p>

      {error && <Alert type="error" message={error} />}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {cards.map((card) => (
          <Link key={card.label} to={card.to} className="card hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">{card.label}</div>
                <div className={`text-3xl font-bold ${card.color}`}>{card.value}</div>
              </div>
              <div className="text-3xl">{card.icon}</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold mb-3">Quick Management</h2>
          <div className="space-y-2">
            <Link to="/admin/drives" className="block p-3 rounded-md hover:bg-gray-50 border border-gray-200">
              <span className="mr-2">📋</span> Manage Placement Drives
            </Link>
            <Link to="/admin/applications" className="block p-3 rounded-md hover:bg-gray-50 border border-gray-200">
              <span className="mr-2">📝</span> View All Applications
            </Link>
            <Link to="/admin/students" className="block p-3 rounded-md hover:bg-gray-50 border border-gray-200">
              <span className="mr-2">🎓</span> View Students
            </Link>
            <Link to="/admin/companies" className="block p-3 rounded-md hover:bg-gray-50 border border-gray-200">
              <span className="mr-2">🏢</span> View Companies
            </Link>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold mb-3">System Information</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-gray-500">Placement Success Rate</dt>
              <dd className="font-medium">
                {stats?.totalApplications > 0
                  ? Math.round((stats.totalSelected / stats.totalApplications) * 100)
                  : 0}
                %
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Avg Applications per Drive</dt>
              <dd className="font-medium">
                {stats?.totalDrives > 0
                  ? (stats.totalApplications / stats.totalDrives).toFixed(1)
                  : 0}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-gray-500">Avg Drives per Company</dt>
              <dd className="font-medium">
                {stats?.totalCompanies > 0
                  ? (stats.totalDrives / stats.totalCompanies).toFixed(1)
                  : 0}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </Navbar>
  );
};

export default AdminDashboard;
