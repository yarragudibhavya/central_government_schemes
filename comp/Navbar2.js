import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Navbar2.css";

function Navbar2({ name, type }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className="navbar">
        {/* Left Image */}
        <div className="navbar-logo left">
          <img
            src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0EbrLE5nfbohDJYunZYwnYH5HGr2LD0D_1w&s"}
            alt="Left Logo"
          />
        </div>

        {/* Center Scheme Name and Type */}
        <div className="navbar-title">
          <h1>
            <span style={{ color: "#10b981" }}>{name}</span> <span 
            
            style={{ color: "#10b981" }}>

-            {type}
            </span>
          </h1>
          
          {/* Navigation items below title (Flex column) */}
          <div className={`nav-items ${isMenuOpen ? "open" : ""}`}>
            <nav className="nav_items_row">
              <Link to="/">Home</Link>
              <Link to="/">Schemes</Link>
              <Link to="/">About</Link>
              <Link to="/">Contact</Link>
            </nav>
          </div>
        </div>

        {/* Right Image */}
        <div className="navbar-logo right">
          <img
            src={"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi-bz9lI_E-_WgPc643zMfllupi6P07Jj-cQ&s"}
            alt="Right Logo"
          />
        </div>

        {/* Hamburger menu - Mobile view */}
        <div className="hamburger-menu" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </>
  );
}

export default Navbar2;
