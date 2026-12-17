
import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="nav-container">

          <a href="#hero" className="logo">
            <div className="navbar-logo-morph">
              <i className="fab fa-python"></i>
              <i className="fas fa-chess-knight"></i>
              <i className="fas fa-desktop"></i>
            </div>
          </a>

          <div className="nav-links">
            <a href="#hero" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#interests" className="nav-link">Interests</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#projects" className="nav-link">Projects</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-primary">
              Let's Connect
            </a>

            <button
              className={`mobile-menu-btn ${menuOpen ? 'active' : ''}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>

        </div>
      </nav>

      <div className={`mobile-menu ${menuOpen ? 'active' : ''}`}>
        <a href="#hero" className="mobile-link" onClick={closeMenu}>Home</a>
        <a href="#about" className="mobile-link" onClick={closeMenu}>About</a>
        <a href="#interests" className="mobile-link" onClick={closeMenu}>Interests</a>
        <a href="#skills" className="mobile-link" onClick={closeMenu}>Skills</a>
        <a href="#projects" className="mobile-link" onClick={closeMenu}>Projects</a>
        <a href="#contact" className="mobile-link" onClick={closeMenu}>Contact</a>
      </div>
    </>
  );
}

export default Navbar;
