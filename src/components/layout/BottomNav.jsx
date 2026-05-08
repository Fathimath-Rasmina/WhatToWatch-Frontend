import { NavLink } from 'react-router-dom';
import './BottomNav.css';

const navItems = [
  { to: '/', icon: '🏠', label: 'Home' },
  { to: '/discovery', icon: '🔍', label: 'Discover' },
  { to: '/chat', icon: '💬', label: 'Chat' },
  { to: '/profile', icon: '👤', label: 'Profile' },
];

export default function BottomNav() {
  return (
    <nav className="bottomnav" id="bottomnav">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === '/'}
          className={({ isActive }) =>
            `bottomnav-item ${isActive ? 'bottomnav-item--active' : ''}`
          }
        >
          <span className="bottomnav-icon">{item.icon}</span>
          <span className="bottomnav-label">{item.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
