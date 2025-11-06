import { Outlet, NavLink } from "react-router-dom";
import "./OrvionLayout.css";

export default function OrvionLayout() {
  return (
    <div className="layout-wrapper">

      {/* Sidebar */}
      <aside className="sidebar">

        <div className="studio-logo">Studio</div>

        {/* ACTIVE HIGHLIGHT ENABLED USING NavLink */}
        <NavLink
          to="/dashboard"
          className="sidebar-link"
        >
          Start labeling →
        </NavLink>

        <NavLink
          to="/dashboard"
          className="sidebar-link"
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/activity-log"
          className="sidebar-link"
        >
          Activity Log
        </NavLink>

        <NavLink
          to="/studio-management"
          className="sidebar-link"
        >
          Studio Management
        </NavLink>

        {/* Bottom */}
        <div className="sidebar-footer">
          <div className="sidebar-help">Studio Help</div>
          <div className="profile-row">
            <div className="profile-circle">A</div>
            Abrar
          </div>
        </div>

      </aside>

      {/* Main Section */}
      <section className="main-section">
        <header className="top-header">
          <input className="search-input" placeholder="Search…" />
          <div className="header-icons">
            <div className="icon">🔔</div>
            <div className="icon">⚙️</div>
            <div className="profile-icon">A</div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </section>

    </div>
  );
}
