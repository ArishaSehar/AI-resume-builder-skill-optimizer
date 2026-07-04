// ======================================
// Imports
// ======================================

import { Link } from "react-router-dom";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

import "./Navbar.css";

// ======================================
// Navbar Component
// ======================================

function Navbar() {

  // Mobile Menu State
  const [menuOpen, setMenuOpen] = useState(false);

  return (

    <header className="navbar">

      {/* Logo */}

      <div className="logo">
        AI Resume Builder<span>.</span>
      </div>

      {/* Hamburger Icon */}

      <div
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {
          menuOpen
            ? <HiX />
            : <HiMenu />
        }
      </div>

      {/* Navigation */}

      <nav
        className={`nav-links ${menuOpen ? "active" : ""}`}
      >

        <a
          href="#hero"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </a>

        <a
          href="#advantages"
          onClick={() => setMenuOpen(false)}
        >
          Perks
        </a>

        <a
          href="#features"
          onClick={() => setMenuOpen(false)}
        >
          Features
        </a>

      </nav>

      {/* Right Buttons */}

      <div
        className={`nav-actions ${menuOpen ? "active" : ""}`}
      >

        <Link
          to="/signup"
          onClick={() => setMenuOpen(false)}
        >
          <button className="start-btn">

            Get Started →

          </button>
        </Link>

        <Link
          to="/login"
          onClick={() => setMenuOpen(false)}
        >
          <button className="profile-btn">

            👤

          </button>
        </Link>

      </div>

    </header>

  );
}

export default Navbar;