
function Header() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="mobile-brand">FinTrack</span>
        <p>Personal Finance Manager</p>
      </div>

      <div className="topbar-right">
        <div className="notification-icon">
          <i className="fa-regular fa-bell"></i>
        </div>

        <div className="topbar-avatar">T</div>
      </div>
    </header>
  );
}

export default Header;
