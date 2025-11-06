import React from "react";
import "./Home.css";

export default function Home() {
  return (
    <div className="home-container">

      {/* Top Welcome Section */}
      <div className="welcome-card">
        <div>
          <h2 className="welcome-title">Welcome to Orvion Studio!</h2>
          <h3 className="getting-started">Getting Started Guide</h3>

          <ul className="steps-list">
            <li>✅ Create your first project</li>
            <li>✅ Create your first batch</li>
            <li>✅ Start inviting your labeling team</li>
            <li>✅ Start exploring labeler management</li>
          </ul>
        </div>

        <div className="welcome-img">
          <img
            src="https://dashboard.scale.com/assets/getting-started-illustration.png"
            alt="illustration"
          />
        </div>
      </div>

      {/* Stats ROW */}
      <div className="stats-row">

        {/* Labeling Team Card */}
        <div className="stats-card">
          <h3>Your Labeling Team</h3>
          <div className="team-stats">
            <div>
              <h1>1</h1>
              <p>Total</p>
            </div>

            <div>
              <h1>1</h1>
              <p>Managers</p>
            </div>

            <div>
              <h1>0</h1>
              <p>Members</p>
            </div>

            <div>
              <h1>0</h1>
              <p>Labelers</p>
            </div>

            <div>
              <h1>0</h1>
              <p>Invited</p>
            </div>
          </div>
        </div>

        {/* Projects Card */}
        <div className="stats-card">
          <h3>Your Projects</h3>
          <p className="no-projects">No projects… yet.</p>
        </div>

      </div>
    </div>
  );
}
