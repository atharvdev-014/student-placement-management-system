import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const navItems = {
  student: [
    { to: '/student', label: 'Dashboard', icon: '🏠' },
    { to: '/student/profile', label: 'My Profile', icon: '👤' },
    { to: '/student/drives', label: 'Placement Drives', icon: '📋' },
    { to: '/student/applications', label: 'My Applications', icon: '📝' },
  ],
  company: [
    { to: '/company', label: 'Dashboard', icon: '🏠' },
    { to: '/company/profile', label: 'Company Profile', icon: '🏢' },
    { to: '/company/drives', label: 'My Drives', icon: '📋' },
    { to: '/company/applicants', label: 'Applicants', icon: '👥' },
  ],
  admin: [
    { to: '/admin', label: 'Dashboard', icon: '🏠' },
    { to: '/admin/students', label: 'Students', icon: '🎓' },
    { to: '/admin/companies', label: 'Companies', icon: '🏢' },
    { to: '/admin/drives', label: 'Placement Drives', icon: '📋' },
    { to: '/admin/applications', label: 'Applications', icon: '📝' },
  ],
};

const Navbar = ({ children }) => {
  const { user, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // user is guaranteed by ProtectedRoute, but guard anyway
  if (!user) return null;
  const items = navItems[user.role] || [];

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Top bar (mobile) */}
      <div className="md:hidden bg-brand-600 text-white flex items-center justify-between px-4 py-3">
        <span className="font-semibold">Placement System</span>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-2xl leading-none">
          ☰
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? 'block' : 'hidden'
        } md:block w-full md:w-64 bg-brand-600 text-white min-h-screen md:min-h-full flex-shrink-0`}
      >
        <div className="p-5 border-b border-brand-500 hidden md:block">
          <h1 className="text-lg font-bold">Placement System</h1>
          <p className="text-xs text-brand-100">College Management</p>
        </div>
        <nav className="p-3 space-y-1">
          {items.map((item) => (
            <a
              key={item.to}
              href={item.to}
              className="block px-3 py-2 rounded-md text-sm hover:bg-brand-700 transition-colors"
            >
              <span className="mr-2">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="p-3 mt-auto border-t border-brand-500">
          <div className="px-3 py-2 text-sm">
            <div className="font-medium truncate">{user.name}</div>
            <div className="text-xs text-brand-100 capitalize">{user.role}</div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-brand-700 transition-colors"
          >
            <span className="mr-2">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-4 md:p-8 overflow-x-auto">{children}</main>
    </div>
  );
};

export default Navbar;
