import React from "react";
import "./Annotation.css";

export default function Annotation() {
  return (
    <div className="annotation-container">
      <div className="annotation-header">
        <h2>Start Labeling</h2>
        <button className="annotation-btn">+ Create New Project</button>
      </div>

      <div className="annotation-card">
        <h3>No annotation tasks available</h3>
        <p>Create or select a project from the dashboard.</p>

        <img
          src="https://dashboard.scale.com/assets/empty-annotation.png"
          alt="empty"
          className="annotation-img"
        />
      </div>
    </div>
  );
}
