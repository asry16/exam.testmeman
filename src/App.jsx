
import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Dashboard from "./components/Dashboard";
import "./App.css";

function getInitialTheme() {
  const savedTheme = localStorage.getItem("tmm-theme");

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("tmm-theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "dark" ? "light" : "dark"
    );
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="app">
      <Header
        onMenuClick={() => setMenuOpen((current) => !current)}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <div className="app-layout">
        <Sidebar isOpen={menuOpen} onClose={closeMenu} />

        <main className="workspace">
          <Dashboard />
          <Footer />
        </main>
      </div>
    </div>
  );
}

export default App;
