import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-row">

        <div>
          <h4>Navigation</h4>
          <p>Home</p>
          <p>Become Partner</p>
          <p>Orvion</p>
          <p>Contact Us</p>
        </div>

        <div>
          <h4>Resources</h4>
          <p>Services</p>
          <p>About</p>
        </div>

        <div>
          <h4>Contact Us</h4>
          <p>support@orvion.ai</p>
          <p>sales@orvion.ai</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>Copyright © 2025 Orvion Inc. All rights reserved.</p>
        <div className="footer-links">
          <p>Terms & Conditions</p>
          <p>Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
