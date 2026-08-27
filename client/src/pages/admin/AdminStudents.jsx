import { useState, useEffect } from 'react';
import api from '../../services/api';
import Navbar from '../../components/Navbar';
import Alert from '../../components/Alert';

const AdminStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get('/students');
        setStudents(res.data.students);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load students');
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  const filtered = students.filter(
    (s) =>
      s.name?.toLowerCase().includes(search.toLowerCase()) ||
      s.email?.toLowerCase().includes(search.toLowerCase()) ||
      s.studentId?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <Navbar>
        <div className="text-gray-500">Loading students...</div>
      </Navbar>
    );
  }

  return (
    <Navbar>
      <h1 className="text-2xl font-bold mb-1">Students</h1>
      <p className="text-gray-500 mb-6">View all registered students ({students.length} total).</p>

      {error && <Alert type="error" message={error} />}

      <div className="card mb-4">
        <input
          type="text"
          placeholder="Search by name, email, or student ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input max-w-md"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="card text-center text-gray-500">No students found.</div>
      ) : (
        <div className="card overflow-x-auto">
          <table className="table">
            <thead className="bg-gray-50">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Student ID</th>
                <th>Department</th>
                <th>Course</th>
                <th>CGPA</th>
                <th>Phone</th>
                <th>Skills</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filtered.map((s) => (
                <tr key={s._id}>
                  <td className="font-medium">{s.name}</td>
                  <td>{s.email}</td>
                  <td>{s.studentId || '-'}</td>
                  <td>{s.department || '-'}</td>
                  <td>{s.course || '-'}</td>
                  <td>{s.cgpa || '-'}</td>
                  <td>{s.phone || '-'}</td>
                  <td className="max-w-xs">
                    <div className="truncate" title={s.skills}>
                      {s.skills || '-'}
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

export default AdminStudents;
