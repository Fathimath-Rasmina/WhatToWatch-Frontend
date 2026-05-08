import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './TopBar.css';

export default function TopBar() {
  const { user } = useAuth();

  return (
    <header className="topbar" id="topbar">
      {/* Mobile logo — only visible on small screens */}
      <Link to="/" className="topbar-logo hide-desktop">
        <div className="topbar-logo-icon">W</div>
        <span className="topbar-logo-text">WhatToWatch</span>
      </Link>

      {/* Desktop label */}
      <div className="topbar-title hide-mobile">
        <span className="topbar-subtitle">Your Curated Assistant</span>
      </div>

      {/* Right section */}
      <div className="topbar-actions">
        <Link to="/profile" className="topbar-avatar" id="topbar-avatar">
          {user?.username?.charAt(0).toUpperCase() || 'U'}
        </Link>
      </div>
    </header>
  );
}
