import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = ({ theme, onToggleTheme }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark custom-navbar shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          SPFET
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "nav-link active-link" : "nav-link"
                }
              >
                Dashboard
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/add"
                className={({ isActive }) =>
                  isActive ? "nav-link active-link" : "nav-link"
                }
              >
                Add Transaction
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/reports"
                className={({ isActive }) =>
                  isActive ? "nav-link active-link" : "nav-link"
                }
              >
                Reports
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  isActive ? "nav-link active-link" : "nav-link"
                }
              >
                Settings
              </NavLink>
            </li>

            <li className="nav-item ms-lg-3">
              <button
                type="button"
                className="btn btn-outline-light btn-sm theme-toggle"
                onClick={onToggleTheme}
                aria-label="Toggle dark mode"
                title="Toggle dark mode"
              >
                {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
