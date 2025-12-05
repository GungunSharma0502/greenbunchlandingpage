import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        <p className="footer-text">
          © {new Date().getFullYear()} Green Bunch. All Rights Reserved — 
          <Link to="/privacy-policy" className="footer-link"> Privacy</Link>
          <span className="footer-separator"> • </span>
          <Link to="/terms-and-conditions" className="footer-link"> Terms</Link>
          <span className="footer-separator"> • </span>
          <Link to="/contact" className="footer-link"> Contact</Link>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
