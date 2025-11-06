import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Landing.css";

export default function Landing() {
  return (
    <div className="landing-container">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <div className="hero-section">
        <h1 className="main-title">Ready to Work Without Waiting?</h1>
        <p className="sub-title">
          Join Orvion and experience the future of freelancing fast, direct, and effortless.
        </p>

        <Link to="/login">
          <button className="get-started-btn">Get Started</button>
        </Link>
      </div>

      {/* IMAGE SECTION */}
      <div className="hero-image-wrapper">
        <img
          src="https://custom-images.strikinglycdn.com/res/hrscywv4p/image/upload/c_limit,fl_lossy,h_9000,w_1200,f_auto,q_auto/22673086/662793_11806.png"
          alt="future industry"
          className="hero-image"
        />
      </div>
    </div>
  );
}
