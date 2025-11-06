import React from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Later you can add validation
    navigate("/dashboard");
  };

  return (
    <div className="login-container">
      <div className="login-card">

        {/* Logo */}
        <h1 className="scale-logo">orvion</h1>

        {/* Title */}
        <h2 className="login-title">Log in to your account</h2>

        {/* Google Button */}
        <button className="google-btn">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg"
            alt="google"
          />
          LOG IN WITH GOOGLE
        </button>

        {/* Github Button */}
        <button className="github-btn">
          <img
            src="https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png"
            alt="github"
          />
          LOG IN WITH GITHUB
        </button>

        <div className="divider">or</div>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="login-input"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          className="login-input"
        />

        <p className="forgot">Don't remember your password?</p>

        {/* Login button */}
        <button className="main-login-btn" onClick={handleLogin}>
          Log In
        </button>

        <p className="no-account">
          Don’t have an account? <span>Sign up</span>
        </p>
      </div>
    </div>
  );
}
