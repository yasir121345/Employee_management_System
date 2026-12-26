import { FiBell, FiMenu, FiSearch } from 'react-icons/fi';

export default function Navbar({ pageTitle, onMenuToggle }) {
  return (
    <header className="topbar">
      <div className="topbar-heading">
        <button
          aria-label="Toggle navigation menu"
          className="mobile-menu-button"
          onClick={onMenuToggle}
          type="button"
        >
          <FiMenu />
        </button>
        <div>
          <span className="eyebrow">WORKSPACE</span>
          <h1>{pageTitle}</h1>
        </div>
      </div>

      <div className="topbar-actions">
        <label className="search-box">
          <FiSearch aria-hidden="true" />
          <input aria-label="Search" placeholder="Search anything..." type="search" />
          <span className="search-shortcut">⌘ K</span>
        </label>
        <button aria-label="Notifications" className="icon-button notification-button" type="button">
          <FiBell />
          <span className="notification-dot" />
        </button>
        <div className="topbar-divider" />
        <button className="profile-button" type="button">
          <span className="avatar">MY</span>
          <span className="profile-copy">
            <strong>MOHAMMAD YASIR</strong>
            <small>Administrator</small>
          </span>
        </button>
      </div>
    </header>
  );
}
