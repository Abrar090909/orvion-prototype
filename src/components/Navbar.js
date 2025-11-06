import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="nav-container">
      <div className="nav-left">Orvion</div>

      <ul className="nav-menu">
        <li><Link to="/">Home</Link></li>
        <li><a href="#">Become Partner</a></li>
        <li><a href="#">Open Project's</a></li>

        <li className="dropdown">
          <a>Resources ▾</a>
          <div className="dropdown-menu">
            <a href="#">Docs</a>
            <a href="#">API</a>
            <a href="#">Support</a>
          </div>
        </li>

        <li><Link to="/login">Orvion</Link></li>
      </ul>
    </nav>
  );
}
