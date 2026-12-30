import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX, FiCalendar } from "react-icons/fi";
import "./Header.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="lexora-header">
      <div className="header-container">

        {/* ================================
            LOGO
        ================================= */}
        <Link
          to="/"
          className="lexora-logo"
          onClick={closeMenu}
        >
          <div className="logo-mark">
            <span>⚖</span>
          </div>

          <div className="logo-text">
            <h2>KHUBAIB ASGHAR</h2>
            <span>LAW ASSOCIATES</span>
          </div>
        </Link>


        {/* ================================
            NAVIGATION
        ================================= */}
        <nav
          className={`lexora-nav ${
            menuOpen ? "nav-open" : ""
          }`}
        >
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About
          </Link>

          <Link to="/practice-areas" onClick={closeMenu}>
            Practice Areas
          </Link>

          <Link to="/cases" onClick={closeMenu}>
            Cases
          </Link>

          <Link to="/attorneys" onClick={closeMenu}>
            Attorneys
          </Link>

          <Link to="/blog" onClick={closeMenu}>
            Blog
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>


          {/* Mobile Appointment Button */}
          <Link
            to="/appointment"
            className="mobile-appointment-btn"
            onClick={closeMenu}
          >
            <FiCalendar />
            <span>Book Appointment</span>
          </Link>
        </nav>


        {/* ================================
            DESKTOP APPOINTMENT BUTTON
        ================================= */}
        <Link
          to="/appointment"
          className="appointment-btn"
        >
          <FiCalendar />
          <span>Book Appointment</span>
        </Link>


        {/* ================================
            MOBILE MENU BUTTON
        ================================= */}
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

      </div>
    </header>
  );
};

export default Header;
