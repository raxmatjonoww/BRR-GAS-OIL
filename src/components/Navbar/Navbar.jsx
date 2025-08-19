import React, { useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="Navbar">
      <div className="Navbar__container">
        {/* Logo */}
        <div className="Navbar__logo">
          <a href="/">
            <img src={logo} alt="Logo" />
            <h1>BRR GAS OIL <br /> INTERNATIONAL</h1>
          </a>
        </div>

        {/* Links */}
        <nav className={`Navbar__links ${menuOpen ? 'active' : ''}`}>
          <a href="/" onClick={closeMenu}>Home</a>
          <a href="#services" onClick={closeMenu}>Products</a>
          <a href="#about" onClick={closeMenu}>Gasoline</a>
          <a href="#blog" onClick={closeMenu}>Blog</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>

        {/* Hamburger toggle */}
        <div className="Navbar__toggle" onClick={toggleMenu}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
