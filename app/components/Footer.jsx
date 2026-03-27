'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <a href="#" className="footer-logo">
            Personal<span> Website</span>
          </a>
          <p className="footer-text">
            IT professionals who can work and understand various IT fields.
          </p>
          <div className="footer-social-links">
            <a href="https://github.com/pack467" className="footer-social-link" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a
              href="https://www.linkedin.com/in/mhd-galih-khairi-033255181"
              className="footer-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a
              href="https://www.facebook.com/mhd.g.khairi.3"
              className="footer-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook"></i>
            </a>
            <a
              href="https://www.instagram.com/mgalihkhairi"
              className="footer-social-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://www.youtube.com/@lordujang" className="footer-social-link" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
          <p className="copyright">
            © <span id="currentYear">{currentYear}</span> Mhd. Galih Khairi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
