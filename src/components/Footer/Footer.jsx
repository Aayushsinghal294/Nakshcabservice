// ...existing code...
import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import Logo from "../../assets/logo.png"; // replace with your actual logo path

const Footer = () => {
  const onSubscribe = (e) => {
    e.preventDefault();
    // placeholder: integrate email subscription endpoint if available
    alert("Thanks — subscription saved (demo).");
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="footer-inner container">
        <div className="footer-brand">
          <img src={Logo} alt="Naksh Cabs logo" className="footer-logo" />
          <p className="brand-desc">
            Naksh Cabs — Safe, punctual and comfortable rides in Indore & nearby regions.
          </p>
          <div className="contact">
            <a href="tel:+918878887711" className="tel">+91 88788 87711</a>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer Navigation">
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/rides">Rides</Link></li>
              <li><Link to="/packages">Packages</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Services</h4>
            <ul>
              <li><Link to="/airport-transfers">Airport Transfers</Link></li>
              <li><Link to="/outstation">Outstation Trips</Link></li>
              <li><Link to="/corporate">Corporate Rides</Link></li>
              <li><Link to="/hourly">Hourly Rentals</Link></li>
            </ul>
          </div>

      
        
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} Naksh Cab Services. All rights reserved.</p>
          <div className="legal-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;