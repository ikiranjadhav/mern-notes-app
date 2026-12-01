
import { Routes, Route, NavLink } from "react-router-dom";
import { useTheme } from "./context/ThemeContext";
import CreateNote from "./pages/CreateNote";
import NotFound from "./pages/NotFound";

import Home from "./pages/Home";
import Notes from "./pages/Notes";
import About from "./pages/About";

import "./App.css";

// MERN Notes App - GitHub update practice


function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`app-shell ${theme}`}>

      {/* NAVIGATION BAR */}
      <nav className="navbar">
        <h2>My Notes 📝</h2>

        
<div className="nav-links">

  <NavLink to="/" end>
    Home
  </NavLink>

  <NavLink to="/notes">
    Notes
  </NavLink>

  <NavLink to="/create">
    Create Note
  </NavLink>

  <NavLink to="/about">
    About
  </NavLink>

</div>


        <button
          type="button"
          className="theme-btn"
          onClick={toggleTheme}
        >
          {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
        </button>
      </nav>

      {/* PAGE ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/about" element={<About />} />
        <Route path="/create" element={<CreateNote />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

    </div>
  );
}

export default App;
