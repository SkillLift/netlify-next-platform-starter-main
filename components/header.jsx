"use client"; // Add this directive to make it a client component

import React, { useState } from "react";
import Link from "next/link"; // Import Link from next/link
import "../styles/header.css"; // Link to the CSS file for styling

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <nav className="navbar">
        {/* Logo Section */}
        <div className="logo">
          <img src="/favicon.svg" alt="Favicon" className="logo-image" /> Next Deals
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
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/blog">Blog</Link>
          </li>
          <li>
            <Link href="/deals">Deals</Link>
          </li>
          <li>
            <Link href="/featured">Featured</Link>
          </li>
          <li>
            <Link href="/freebies">Freebies</Link>
          </li>
          <li>
    <Link href="/register">
      <button className="register-button">Register</button>
    </Link>
  </li>
  <li>
    <Link href="/login">
      <button className="login-button">Login</button>
    </Link>
  </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
