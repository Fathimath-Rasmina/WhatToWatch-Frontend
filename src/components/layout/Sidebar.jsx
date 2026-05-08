import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Sidebar.css';

export default function Sidebar() {
  const { user, logout } = useAuth();

  const mainLinks = [
    { to: '/', icon: '🏠', label: 'Home' },
    { to: '/discovery', icon: '🔍', label: 'Discover' },
    { to: '/chat', icon: '💬', label: 'Chat' },
    { to: '/profile', icon: '👤', label: 'Profile' },
  ];

  const libraryLinks = [
    { to: '/history', icon: '📺', label: 'History' },
    { to: '/favorites', icon: '❤️', label: 'Favorites' },
  ];

  return (
    <aside className="sidebar" id="sidebar-nav">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">W</div>
        <span className="sidebar-logo-text">WhatToWatch</span>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar-nav">
        <div className="sidebar-section">
          {mainLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
              }
            >
              <span className="sidebar-link-icon">{link.icon}</span>
              <span className="sidebar-link-label">{link.label}</span>
            </NavLink>
          ))}
        </div>

        <div className="sidebar-divider" />

        <div className="sidebar-section">
          <span className="sidebar-section-title">Library</span>
          {libraryLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
              }
            >
              <span className="sidebar-link-icon">{link.icon}</span>
              <span className="sidebar-link-label">{link.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* User Card */}
      <div className="sidebar-user">
        <div className="sidebar-user-avatar">
          {user?.username?.charAt(0).toUpperCase() || 'U'}
        </div>
        <div className="sidebar-user-info">
          <span className="sidebar-user-name">{user?.username || 'User'}</span>
          <button className="sidebar-logout-btn" onClick={logout}>
            Sign out
          </button>
        </div>
      </div>
    </aside>
  );
}
