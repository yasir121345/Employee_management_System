import { NavLink } from 'react-router-dom';
import {
  FiBriefcase,
  FiGrid,
  FiSettings,
  FiUsers,
} from 'react-icons/fi';

const navigation = [
  { label: 'Dashboard', to: '/', icon: FiGrid },
  { label: 'Employees', to: '/employees', icon: FiUsers },
  { label: 'Departments', to: '/departments', icon: FiBriefcase },
  { label: 'Settings', to: '/settings', icon: FiSettings },
];

export default function Sidebar({ menuOpen, onNavigate }) {
  return (
    <aside className={`sidebar${menuOpen ? ' sidebar-open' : ''}`}>
      <NavLink className="brand" onClick={onNavigate} to="/">
        <span className="brand-mark"><FiBriefcase /></span>
        <span className="brand-copy">
          <strong>EMS</strong>
          <small>Employee Management System</small>
        </span>
      </NavLink>

      <div className="sidebar-label">MENU</div>
      <nav aria-label="Main navigation" className="sidebar-nav">
        {navigation.map(({ label, to, icon: Icon }) => (
          <NavLink
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            end={to === '/'}
            key={to}
            onClick={onNavigate}
            to={to}
          >
            <Icon aria-hidden="true" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-icon"><FiBriefcase /></div>
        <div>
          <strong>People first</strong>
          <span>Building better teams</span>
        </div>
      </div>
    </aside>
  );
}
