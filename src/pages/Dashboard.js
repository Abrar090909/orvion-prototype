import React from "react";
import "./Dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard-container">

      {/* Getting Started Section */}
      <div className="card large-card">
        <h2 className="section-title">Welcome to Orvion Studio!</h2>

        <h3 className="guide-title">Getting Started Guide</h3>

        <ul className="guide-list">
          <li>Create your first project</li>
          <li>Create your first batch</li>
          <li>Start inviting your labeling team</li>
          <li>Start exploring labeler management</li>
        </ul>

        <div className="dashboard-illustration">
          <img
            src="https://assets.scale.com/studio/illustrations/getting-started.png"
            alt="illustration"
          />
        </div>
      </div>

      {/* Team & Projects Section */}
      <div className="two-col">

        <div className="card small-card">
          <div className="card-header">
            <h3>Your Labeling Team</h3>
          </div>

          <div className="team-stats">
            <div><h2>1</h2><p>Total</p></div>
            <div><h2>1</h2><p>Managers</p></div>
            <div><h2>0</h2><p>Members</p></div>
            <div><h2>0</h2><p>Labelers</p></div>
            <div><h2>0</h2><p>Invited</p></div>
          </div>
        </div>

        <div className="card small-card">
          <div className="card-header">
            <h3>Your Projects</h3>
            <button className="link-btn">Create new project →</button>
          </div>

          <p>No recent projects.</p>
        </div>

      </div>
    </div>
  );
}
