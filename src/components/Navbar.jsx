import React, { useState } from "react";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
        <a className="navbar-toggle" href="#" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? "Close" : "Menu"}
        </a>

      <h3 className="brand">METEORA</h3>
      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
      <ul className={`nav-links ${menuOpen ? "open left-160" : ""}`}>
        <li>Galaxies</li>
        <li>Solar System</li>
        <li>Earth</li>
      </ul>
    </nav>
  );
}

export default Navbar;
