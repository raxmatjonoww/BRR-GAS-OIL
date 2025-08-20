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
          <a href="/" onClick={closeMenu}>Главная</a>
          <a href="http://localhost:5174/" onClick={closeMenu}>Продукты</a>
          <a href="/" onClick={closeMenu}>Бензин</a>
          <a href="/" onClick={closeMenu}>Блог</a>
          <a href="/contact" onClick={closeMenu}>Контакты</a>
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
