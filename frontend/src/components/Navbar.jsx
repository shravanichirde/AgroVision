import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="glass sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary-400 to-primary-600 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:shadow-primary-400/40 transition-all">
              <span className="text-white font-bold text-lg">🌿</span>
            </div>
            <span className="font-display font-bold text-xl bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-primary-300">
              AgroVision
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {user ? (
              <>
                <Link
                  to="/dashboard"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive('/dashboard')
                      ? 'bg-primary-500/20 text-primary-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Dashboard
                </Link>
                <Link
                  to="/upload"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive('/upload')
                      ? 'bg-primary-500/20 text-primary-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  New Scan
                </Link>
                <Link
                  to="/profile"
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive('/profile')
                      ? 'bg-primary-500/20 text-primary-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Profile
                </Link>
                <div className="w-px h-6 bg-white/10 mx-2"></div>
                <span className="text-sm text-gray-500 mr-2">Hi, {user.name?.split(' ')[0]}</span>
                <button onClick={handleLogout} className="px-4 py-2 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition-all"
                >
                  Login
                </Link>
                <Link to="/signup" className="btn-primary text-sm !px-5 !py-2">
                  Get Started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-400 hover:text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 animate-slide-up">
            {user ? (
              <div className="flex flex-col gap-1">
                <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/5">Dashboard</Link>
                <Link to="/upload" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/5">New Scan</Link>
                <Link to="/profile" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/5">Profile</Link>
                <button onClick={handleLogout} className="px-4 py-3 rounded-lg text-sm font-medium text-red-400 hover:bg-red-500/10 text-left">Logout</button>
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium text-gray-300 hover:bg-white/5">Login</Link>
                <Link to="/signup" onClick={() => setMenuOpen(false)} className="px-4 py-3 rounded-lg text-sm font-medium text-primary-400 hover:bg-primary-500/10">Sign Up</Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
