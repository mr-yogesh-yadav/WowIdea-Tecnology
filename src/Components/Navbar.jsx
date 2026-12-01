
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaArrowRightLong } from "react-icons/fa6";
import { FaBars, FaXmark } from "react-icons/fa6";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" onClick={closeMenu}>
          <span className="logo-icon">W</span>

          <span className="logo-text">
            Wowidea
            <small>TECHNOLOGY</small>
          </span>
        </Link>
      </div>

      <div
        className={`navbar-links ${menuOpen ? "active" : ""}`}
      >
        <Link to="/" onClick={closeMenu}>Home</Link>

        <Link to="/about-us" onClick={closeMenu}>
          About Us
        </Link>

        <Link to="/services" onClick={closeMenu}>
          Services
        </Link>

        <Link to="/#projects" onClick={closeMenu}>
          Our Work
        </Link>

        <Link to="/contact" onClick={closeMenu}>
          Contact
        </Link>
      </div>

      <div className="navbar-buttons">
        <Link
          to="/contact"
          className="navbar-button"
          onClick={closeMenu}
        >
          Let's Talk
          <span>
            <FaArrowRightLong />
          </span>
        </Link>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <FaXmark /> : <FaBars />}
      </button>
    </nav>
  );
}

export default Navbar;
