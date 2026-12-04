
import { useEffect, useState } from "react";
import "./Sidebar.css";

const mainItems = [
  {
    label: "Home",
    href: "#top",
    icon: (
      <>
        <path d="m3 11 9-7 9 7v9H3z" />
        <path d="M9 20v-6h6v6" />
      </>
    ),
  },
  {
    label: "My exams",
    href: "#exam",
    icon: (
      <>
        <rect x="5" y="4" width="14" height="16" rx="2" />
        <path d="M9 8h6M9 12h6" />
      </>
    ),
  },
  {
    label: "Practice now",
    href: "#start",
    icon: <path d="M8 5v14l11-7z" />,
  },
];

const progressItems = [
  {
    label: "My target",
    href: "#target",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
  },
  {
    label: "My topics",
    href: "#topics",
    icon: (
      <>
        <rect x="4" y="4" width="6" height="6" rx="1" />
        <rect x="14" y="4" width="6" height="6" rx="1" />
        <rect x="4" y="14" width="6" height="6" rx="1" />
        <rect x="14" y="14" width="6" height="6" rx="1" />
      </>
    ),
  },
  {
    label: "My speed",
    href: "#speed",
    icon: (
      <>
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2 2M9 3h6" />
      </>
    ),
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
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

function Sidebar({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;

    function handleEscape(event) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  const [activeItem, setActiveItem] = useState("Home");
  const [moreOpen, setMoreOpen] = useState(false);

  function navigate(label) {
    setActiveItem(label);
    onClose();
  }

  return (
    <>
      <button
        className={`sidebar-overlay ${isOpen ? "visible" : ""}`}
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        tabIndex={isOpen ? 0 : -1}
      />

      <aside
        className={`sidebar ${isOpen ? "mobile-open" : ""}`}
        aria-label="Dashboard sidebar"
      >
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

          <div className="sidebar-more">
            <button
              className="sidebar-item sidebar-more-trigger"
              type="button"
              aria-expanded={moreOpen}
              onClick={() => setMoreOpen((current) => !current)}
            >
              <SidebarIcon>
                <>
                  <circle cx="6" cy="12" r="1" />
                  <circle cx="12" cy="12" r="1" />
                  <circle cx="18" cy="12" r="1" />
                </>
              </SidebarIcon>
              <span>More</span>
              <span className={`sidebar-chevron ${moreOpen ? "expanded" : ""}`}>
                ⌄
              </span>
            </button>

            {moreOpen && (
              <div className="sidebar-more-items">
                {moreItems.map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`sidebar-item sidebar-more-link ${
                      activeItem === item ? "active" : ""
                    }`}
                    onClick={() => navigate(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
