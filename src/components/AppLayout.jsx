import { useLocation } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';

const pageTitles = {
  '/': 'Dashboard',
  '/employees': 'Employees',
  '/departments': 'Departments',
  '/settings': 'Settings',
};

export default function AppLayout({ children, menuOpen, onMenuToggle }) {
  const { pathname } = useLocation();
  const pageTitle = pageTitles[pathname] ?? 'Dashboard';

  return (
    <div className="app-shell">
      <Sidebar
        menuOpen={menuOpen}
        onNavigate={() => menuOpen && onMenuToggle()}
      />
      {menuOpen && (
        <button
          aria-label="Close navigation menu"
          className="sidebar-backdrop"
          onClick={onMenuToggle}
          type="button"
        />
      )}
      <div className="app-main">
        <Navbar pageTitle={pageTitle} onMenuToggle={onMenuToggle} />
        <main className="main-content">{children}</main>
      </div>
    </div>
  );
}
