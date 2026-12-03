import logo from "../assets/testmeman-logo.png";
import { useState } from "react";
import "./Header.css";

function Header({ onMenuClick }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const [dark, setDark] = useState(
    document.documentElement.dataset.theme === "dark"
  );

  function toggleTheme() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    localStorage.setItem("tmm-theme", next ? "dark" : "light");
  }

  return (
    <header className="top-header">
      <div className="header-brand">
        <button className="header-menu" onClick={onMenuClick} aria-label="Open menu">
          ☰
        </button>
        <a href="#top">
          <img src={logo} alt="TestMeMan" />
        </a>
      </div>

      <nav className="header-links">
        <a href="#exam">My exams</a>
        <a href="#top">Dashboard</a>
        <a href="#start">Prepare</a>
        <a href="#leaderboard">Leaderboard</a>

        <div className="header-more">
          <button onClick={() => setMoreOpen(!moreOpen)}>
            More <span>⌄</span>
          </button>
          {moreOpen && (
            <div className="header-dropdown">
              {["Past tests", "Saved questions", "Streak and rewards", "Refer friends", "Passes", "Settings"].map(item => (
                <a href={`#${item.toLowerCase().replaceAll(" ", "-")}`} key={item}>
                  {item}
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className="header-actions">
        <button className="header-action" aria-label="Search">⌕</button>
        <button className="header-language">◎ English</button>
        <button className="header-action" onClick={toggleTheme} aria-label="Toggle theme">
          {dark ? "☀" : "☾"}
        </button>
        <span className="header-streak">🔥 6</span>
        <div className="header-avatar">DR</div>
      </div>
    </header>
  );
}

export default Header;