
function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          <div className="footer-logo">
            <div className="navbar-logo-morph footer-variant">
              <i className="fab fa-java"></i>
              <i className="fas fa-laptop-code"></i>
              <i className="fas fa-code"></i>
            </div>

            <p>
              Building the future, one line of code at a time.
            </p>
          </div>

          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Anuja Potdar.
            All rights reserved.
          </p>

          <p>Designed & Built by Anuja Potdar</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
