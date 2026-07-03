import { FaInstagram, FaFacebook, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <h2 className="footer-logo">SELENE</h2>

      <div className="footer-divider">
        <span></span>
        ◆
        <span></span>
      </div>

      <p className="footer-text">
        Luxury fragrances crafted with elegance and sophistication.
      </p>

      <div className="footer-icons">
        <FaInstagram />
        <FaFacebook />
        <FaEnvelope />
      </div>

      <div className="footer-line"></div>

      <p className="copyright">
        © 2026 Selene. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;