import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-content">
        <div className="logo font-royal">
          SAMRAT <span>RESTAURANT</span>
        </div>
        
        <ul className={`nav-links ${mobileMenu ? 'active' : ''}`}>
          <li><a href="#home" onClick={() => setMobileMenu(false)}>Home</a></li>
          <li><a href="#about" onClick={() => setMobileMenu(false)}>About</a></li>
          <li><a href="#menu" onClick={() => setMobileMenu(false)}>Menu</a></li>
          <li><a href="#gallery" onClick={() => setMobileMenu(false)}>Gallery</a></li>
          <li><a href="#contact" onClick={() => setMobileMenu(false)}>Contact</a></li>
        </ul>

        <div className="burger" onClick={() => setMobileMenu(!mobileMenu)}>
          <div className={mobileMenu ? 'line1 active' : 'line1'}></div>
          <div className={mobileMenu ? 'line2 active' : 'line2'}></div>
          <div className={mobileMenu ? 'line3 active' : 'line3'}></div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
