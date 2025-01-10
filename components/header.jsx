"use client"; // Add this directive to make it a client component

import React, { useState } from "react";
import "../styles/header.css"; // Link to the CSS file for styling

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <nav className="navbar">
        {/* Logo Section */}
        <div className="logo">
          <img src="/favicon.svg" alt="Favicon" className="logo-image" /> Huge Bargains
        </div>

        {/* Hamburger Icon */}
        <div
          className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation Links */}
        <ul className={`nav-links ${menuOpen ? "show" : ""}`}>
          <li><a href="/">Home</a></li>
          <li><a href="/blogs">Blog</a></li>
          <li><a href="/deals">Deals</a></li>
          <li><a href="/featured">Featured</a></li>
          <li><a href="/freebies">Freebies</a></li>
          <li><a href="/Register">Register</a></li>
          <li><a href="/login">Login</a></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
