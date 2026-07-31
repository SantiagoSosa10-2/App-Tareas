import React, { useEffect, useState } from "react";
import "./Footer.css";

function Footer() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <footer className="footer">
      <p>© 2026 TaskApp - Organiza tus tareas fácilmente.</p>

      <button className="theme-btn" onClick={toggleTheme}>
        {darkMode ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
      </button>
    </footer>
  );
}

export default Footer;