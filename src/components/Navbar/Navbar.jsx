import React, { useState, useEffect } from 'react';
import './Navbar.css';

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M22 16.92V21a1 1 0 0 1-1.09 1 19 19 0 0 1-8.63-3.07 19 19 0 0 1-6-6A19 19 0 0 1 2 3.09 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75c.12.9.37 2.21.8 3.54a1 1 0 0 1-.24 1L7.6 9.6a15 15 0 0 0 6 6l1.3-1.3a1 1 0 0 1 1-.24c1.33.43 2.64.68 3.54.8a1 1 0 0 1 .75 1V22z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePage, setActivePage] = useState('Home');

  const navLinks = [
    { id: '', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'rides', label: 'Rides' },
    { id: 'packages', label: 'Packages' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <a href="#home" className="logo-wrapper">
            <div className="logo-icon">N</div>
            <div className="logo-text">
              <h1>Naksh Cab Services</h1>
              <p>Premium Rides</p>
            </div>
          </a>

          <div className="nav-desktop">
            <ul className="nav-links">
              {navLinks.map(link => (
                <li key={link.id}>
                  <a
                    href={`/${link.id}`}
                    className={`nav-link ${activePage === link.label ? 'active' : ''}`}
                    onClick={() => setActivePage(link.label)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="nav-actions">
            <a href="tel:+918878887711" className="btn call-btn">
              <PhoneIcon />
              <span>Call</span>
            </a>
            <a href="#book" className="btn book-btn">
              Book Now
            </a>
          </div>

          <button
            className="mobile-toggle"
            onClick={() => setIsOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        <button
          className="mobile-close"
          onClick={() => setIsOpen(false)}
          aria-label="Close menu"
        >
          <XIcon />
        </button>

        <div className="mobile-brand">
          <div className="logo-icon">N</div>
          <div>
            <h2>Naksh Cabs</h2>
            <p>Premium Rides</p>
          </div>
        </div>

        <ul className="mobile-links">
          {navLinks.map(link => (
            <li key={link.id} className="mobile-link">
              <a
                href={`/${link.id}`}
                className={activePage === link.label ? 'active' : ''}
                onClick={() => {
                  setActivePage(link.label);
                  setIsOpen(false);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="mobile-actions">
          <a href="tel:+918878887711" className="btn call-btn" onClick={() => setIsOpen(false)}>
            <PhoneIcon />
            <span>Call Now</span>
          </a>
          <a  href="https://api.whatsapp.com/send?phone=918878887711"  className="btn book-btn" onClick={() => setIsOpen(false)}>
            Book Ride
          </a>
        </div>
      </div>

      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)} />
      )}

    
    </>
  );
};

export {Navbar};