
import { useState } from "react";
import logo from "../assets/testmeman-logo.png";
import "./Header.css";

function Header({ onMenuClick, theme, onThemeToggle }) {
  const [moreOpen, setMoreOpen] = useState(false);

  const moreItems = [
    "Past tests",
    "Saved questions",
    "Streak and rewards",
    "Refer friends",
    "Passes",
    "Settings",
  ];

  return (
    <header className="top-header">
      <div className="header-brand">
        <button
          className="header-menu"
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle navigation menu"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <a href="#top" aria-label="TestMeMan home">
          <img src={logo} alt="TestMeMan" />
        </a>
      </div>

      <nav className="header-links" aria-label="Main navigation">
        <a href="#exam">My exams</a>
        <a href="#top">Dashboard</a>
        <a href="#start">Prepare</a>
        <a href="#leaderboard">Leaderboard</a>

        <div className="header-more">
          <button
            type="button"
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((current) => !current)}
          >
            More
            <span aria-hidden="true">⌄</span>
          </button>

          {moreOpen && (
            <div className="header-dropdown">
              {moreItems.map((item) => (
                <a
                  href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                  key={item}
                  onClick={() => setMoreOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className="header-actions">
        <button
          className="header-action"
          type="button"
          aria-label="Search (coming soon)"
          title="Search"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 4.5 4.5" />
          </svg>
        </button>

        <button
          className="header-action"
          type="button"
          onClick={onThemeToggle}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          title="Toggle theme"
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 15.5A8.5 8.5 0 0 1 8.5 3.5 8.5 8.5 0 1 0 20.5 15.5Z" />
            </svg>
          )}
        </button>

        <div className="header-avatar" aria-label="Debapriya's profile">
          DR
        </div>
      </div>
    </header>
  );
}

export default Header;
