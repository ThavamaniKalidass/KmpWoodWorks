
import React, { useState, useEffect } from 'react';
import './Navbar.css';
import Calculator from './Calculator';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleCalculator = (e) => {
    e.preventDefault();
    setIsCalculatorOpen(!isCalculatorOpen);
    setIsOpen(false); // Close mobile menu if open
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="logo">
            <div className="logo-text-group">
              <h2 className="brand-name">KMP <span className="highlight-yellow">Wood Works</span></h2>
            </div>
          </div>

          <div className={`nav-links ${isOpen ? 'active' : ''}`}>
            <a href="#home" onClick={toggleMenu}>Home</a>
            <a href="#about" onClick={toggleMenu}>About Us</a>
            <a href="#works" onClick={toggleMenu}>Our Work</a>
            <a href="#reviews" onClick={toggleMenu}>Customer Reviews</a>
            <a href="#contact-details" onClick={toggleMenu}>Contact Us</a>
            <a href="#calculator" onClick={toggleCalculator} className="calculator-link-mobile">Calculator 🧮</a>
            <div className="mobile-call-btn">
              <a href="tel:+919345994347" className="call-btn-mobile">📞 Kalidass : +91 9345756831</a>
            </div>
          </div>

          <div className="nav-action desktop-only">
            <button onClick={toggleCalculator} className="calculator-btn">Calculator 🧮</button>
            <a href="tel:+919345756831" className="call-btn">
              📞 Kalidass : +91 9345756831
            </a>
          </div>

          <div className="hamburger" onClick={toggleMenu}>
            <span className="bar"></span>
            <span className="bar"></span>
            <span className="bar"></span>
          </div>
        </div>
      </nav>
      <Calculator isOpen={isCalculatorOpen} onClose={() => setIsCalculatorOpen(false)} />
    </>
  );
};

export default Navbar;
