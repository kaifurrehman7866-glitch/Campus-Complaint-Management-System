import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell, ChevronRight, ClipboardList, LayoutDashboard, LogOut, Menu,
  Plus, UserRound, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import UniversityBrand from './UniversityBrand';

export default function PortalLayout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const isAdmin = user.role === 'Administrator';
  const links = isAdmin
    ? [
        { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: '/admin/complaints', label: 'Complaint management', icon: ClipboardList },
        { to: '/profile', label: 'My account', icon: UserRound }
      ]
    : [
        { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: '/complaints/new', label: 'Submit a complaint', icon: Plus },
        { to: '/complaints', label: 'My complaints', icon: ClipboardList },
        { to: '/profile', label: 'My account', icon: UserRound }
      ];

  const handleLogout = async () => {
    setLogoutError('');
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      setLogoutError(error.message);
    }
  };

  return (
    <div className="app-shell">
      {menuOpen && <button className="backdrop" aria-label="Close navigation" onClick={() => setMenuOpen(false)} />}
      <aside className={`sidebar${menuOpen ? ' open' : ''}`}>
        <Link className="sidebar-brand" to={isAdmin ? '/admin' : '/dashboard'} onClick={() => setMenuOpen(false)}>
          <UniversityBrand compact inverse />
        </Link>
        <div className="sidebar-campus">SAHIWAL CAMPUS</div>
        <div className="nav-caption">WORKSPACE</div>
        <nav aria-label="Main navigation">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)}>
              <Icon aria-hidden="true" /><span>{label}</span><ChevronRight className="nav-chevron" aria-hidden="true" />
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {logoutError && <p className="sidebar-error" role="alert">{logoutError}</p>}
          <div className="sidebar-help">
            <span className="help-dot" />
            <div><strong>Campus services</strong><small>Complaint portal</small></div>
          </div>
          <button className="logout-btn" onClick={handleLogout}><LogOut aria-hidden="true" /> Sign out</button>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Menu /></button>
          <div className="topbar-context">
            <span className="topbar-campus">COMSATS UNIVERSITY ISLAMABAD</span>
            <span className="topbar-separator">/</span>
            <span>Sahiwal Campus</span>
          </div>
          <div className="top-actions">
            <span className="role-label">{isAdmin ? 'Administrator' : 'Student portal'}</span>
            <span className="icon-button" aria-hidden="true"><Bell /></span>
            <div className="avatar" aria-hidden="true">{user.fullName.charAt(0).toUpperCase()}</div>
            <div className="top-user"><strong>{user.fullName}</strong><span>{user.role}</span></div>
          </div>
        </header>
        <main className="content page-enter">{children}</main>
      </section>
    </div>
  );
}
