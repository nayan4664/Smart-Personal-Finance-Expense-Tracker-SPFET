import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./layout.css";

const Layout = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("spfet_theme");
    return saved ? saved : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("spfet_theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="app-wrapper">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main className="main-content">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
