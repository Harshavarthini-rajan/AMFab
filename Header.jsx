import React, { useState } from "react";
import "./Sections.css";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <h1 className="logo">AM Fabrics</h1>

      {/* Hamburger button */}
      <div className="menu-icon" onClick={toggleMenu}>
        <div className={menuOpen ? "bar change bar1" : "bar bar1"}></div>
        <div className={menuOpen ? "bar change bar2" : "bar bar2"}></div>
        <div className={menuOpen ? "bar change bar3" : "bar bar3"}></div>
      </div>

      {/* Navigation links */}
      <nav className={`nav ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>
      </nav>
    </header>
  );
};

export default Header;


