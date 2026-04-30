import { NavLink, useNavigate } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Puzzle,
  Code2,
  CheckSquare,
  BarChart3,
  Info,
  LogOut
} from 'lucide-react';
import { useProgress } from '../hooks/useProgress.js';
import { useUser } from '../hooks/useUser.js';

const ICON_PROPS = { size: 16, strokeWidth: 1.5 };

const NAV = [
  { to: '/', label: 'Bosh sahifa', icon: Home, end: true },
  { to: '/darslar', label: 'Darslar', icon: BookOpen },
  { to: '/muammolar', label: 'Muammoli vaziyatlar', icon: Puzzle },
  { to: '/muharrir', label: 'Kod muharriri', icon: Code2 },
  { to: '/testlar', label: 'Testlar', icon: CheckSquare },
  { to: '/statistika', label: 'Statistika', icon: BarChart3 },
  { to: '/metodika', label: 'Metodika konsepsiyasi', icon: Info }
];

function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts[1]?.[0] || '')).toUpperCase();
}

export default function Sidebar({ open, onClose }) {
  const { points } = useProgress();
  const { user, logout } = useUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm("Tizimdan chiqishni tasdiqlaysizmi?")) {
      logout();
      navigate('/kirish', { replace: true });
    }
  };

  return (
    <aside className={`sidebar${open ? ' open' : ''}`}>
      <div className="sidebar-brand">
        <div className="sidebar-brand-mark">{'</>'}</div>
        <div className="sidebar-brand-text">
          <h1>WebMuammo</h1>
          <p>Muammoli ta'lim platformasi</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section">Asosiy</div>
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            onClick={onClose}
          >
            <Icon {...ICON_PROPS} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">{initials(user?.name)}</div>
          <div className="user-meta">
            <div className="user-name">{user?.name || 'Talaba'}</div>
            <div className="user-stat">
              {user?.group ? `${user.group} · ` : ''}{points} ball
            </div>
          </div>
          <button
            className="user-logout"
            onClick={handleLogout}
            aria-label="Chiqish"
            title="Chiqish"
          >
            <LogOut size={14} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </aside>
  );
}
