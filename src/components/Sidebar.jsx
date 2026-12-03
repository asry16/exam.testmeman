import { useState } from "react";
import "./Sidebar.css";

const mainItems = [
  {
    label: "Home",
    href: "#top",
    icon: <><path d="m3 11 9-7 9 7v9H3z" /></>,
  },
  {
    label: "My exams",
    href: "#exam",
    icon: <><path d="M5 4h14v16H5z" /><path d="M9 8h6M9 12h6" /></>,
  },
  {
    label: "Practice now",
    href: "#start",
    icon: <><path d="M8 5v14l11-7z" /></>,
  },
];

const progressItems = [
  {
    label: "My target",
    href: "#target",
    icon: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /></>,
  },
  {
    label: "My topics",
    href: "#topics",
    icon: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><rect x="14" y="14" width="6" height="6" rx="1" /></>,
  },
  {
    label: "My speed",
    href: "#speed",
    icon: <><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2 2M9 3h6" /></>,
  },
];

const moreItems = [
  "Past tests",
  "Saved questions",
  "Streak and rewards",
  "Leaderboard",
  "Refer friends",
  "Passes",
  "Settings",
];

function SidebarIcon({ children }) {
  return (
    <svg
      className="sidebar-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Sidebar() {
  const [activeItem, setActiveItem] = useState("Home");
  const [mobileOpen, setMobileOpen] = useState(false);

  function navigate(label) {
    setActiveItem(label);
    setMobileOpen(false);
  }

  return (
    <>
      <button
        className="sidebar-mobile-toggle"
        onClick={() => setMobileOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={mobileOpen}
      >
        <span />
        <span />
        <span />
      </button>

      <div
        className={`sidebar-overlay ${mobileOpen ? "visible" : ""}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
      />

      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}>
        <div className="sidebar-profile">
          <div className="sidebar-avatar">DR</div>
          <div>
            <div className="sidebar-greeting">Hi, Debapriya</div>
            <div className="sidebar-caption">Your prep space</div>
          </div>
        </div>

        <nav className="sidebar-navigation" aria-label="Dashboard menu">
          <div className="sidebar-group">
            {mainItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`sidebar-item ${
                  activeItem === item.label ? "active" : ""
                }`}
                aria-current={activeItem === item.label ? "page" : undefined}
                onClick={() => navigate(item.label)}
              >
                <SidebarIcon>{item.icon}</SidebarIcon>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <div className="sidebar-section-label">My progress</div>

          <div className="sidebar-group">
            {progressItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`sidebar-item ${
                  activeItem === item.label ? "active" : ""
                }`}
                aria-current={activeItem === item.label ? "page" : undefined}
                onClick={() => navigate(item.label)}
              >
                <SidebarIcon>{item.icon}</SidebarIcon>
                <span>{item.label}</span>
              </a>
            ))}
          </div>

          <details className="sidebar-more">
            <summary className="sidebar-item">
              <SidebarIcon>
                <><circle cx="6" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="18" cy="12" r="1" /></>
              </SidebarIcon>
              <span>More</span>
              <SidebarIcon>
                <path d="m6 9 6 6 6-6" />
              </SidebarIcon>
            </summary>

            <div className="sidebar-more-items">
              {moreItems.map((item) => (
                <button
                  key={item}
                  className={`sidebar-item sidebar-more-link ${
                    activeItem === item ? "active" : ""
                  }`}
                  onClick={() => navigate(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </details>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;