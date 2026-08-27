import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const AdminCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await api.get('/companies');
        setCompanies(res.data.companies);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load companies');
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading companies...</div>
      </Navbar>
    );
  }

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Companies</h1>
      <p className="text-gray-500 mb-6">View all registered companies ({companies.length} total).</p>

      {error && <Alert type="error" message={error} />}

      {companies.length === 0 ? (
        <div className="card text-center text-gray-500">No companies found.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {companies.map((c) => (
            <div key={c._id} className="card">
              <h3 className="text-lg font-semibold">{c.companyName}</h3>
              <p className="text-sm text-gray-500 mb-3">{c.industry || 'Industry not specified'}</p>
              <dl className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">Email</dt>
                  <dd className="font-medium text-right">{c.email}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Phone</dt>
                  <dd className="font-medium">{c.phone || '-'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Location</dt>
                  <dd className="font-medium">{c.location || '-'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Website</dt>
                  <dd className="font-medium text-right truncate max-w-[60%]">
                    {c.website ? (
                      <a href={c.website} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">
                        {c.website}
                      </a>
                    ) : (
                      '-'
                    )}
                  </dd>
                </div>
              </dl>
              {c.description && (
                <p className="text-sm text-gray-600 mt-3 border-t pt-3">{c.description}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </Navbar>
  );
};

export default AdminCompanies;
