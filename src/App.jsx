import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Header onMenuClick={() => setMenuOpen(!menuOpen)} />

      <div className="app-layout">
        <Sidebar />
        <main className="workspace-placeholder">
          {/* Dashboard content will be built later. */}
          <Footer />
        </main>
      </div>
    </>
  );
}

export default App;