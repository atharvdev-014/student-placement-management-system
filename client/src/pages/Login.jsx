import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Alert from '../components/Alert';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(formData.email, formData.password);
      navigate(`/${user.role}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (email, password) => {
    setFormData({ email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-brand-600">Student Placement Management System</h1>
          <p className="text-gray-500 text-sm mt-1">Sign in to your account</p>
        </div>

        <div className="card">
          {error && <Alert type="error" message={error} onClose={() => setError('')} />}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
                required
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="input"
                required
                placeholder="••••••••"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-sm text-center mt-4 text-gray-600">
            New student?{' '}
            <Link to="/register" className="text-brand-600 hover:underline font-medium">
              Register here
            </Link>
          </p>
        </div>

        {/* Demo credentials helper */}
        <div className="card mt-4 bg-gray-50">
          <h3 className="text-sm font-semibold mb-2">Demo Login Credentials</h3>
          <div className="space-y-1 text-xs">
            <button
              onClick={() => fillDemo('admin@college.edu', 'admin123')}
              className="w-full text-left hover:bg-gray-100 px-2 py-1 rounded"
            >
              <span className="font-medium">Admin:</span> admin@college.edu / admin123
            </button>
            <button
              onClick={() => fillDemo('technova@company.com', 'company123')}
              className="w-full text-left hover:bg-gray-100 px-2 py-1 rounded"
            >
              <span className="font-medium">Company:</span> technova@company.com / company123
            </button>
            <button
              onClick={() => fillDemo('aarav@student.com', 'student123')}
              className="w-full text-left hover:bg-gray-100 px-2 py-1 rounded"
            >
              <span className="font-medium">Student:</span> aarav@student.com / student123
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">Click any row to auto-fill.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
