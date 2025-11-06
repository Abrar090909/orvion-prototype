import React from "react";
import "./ActivityLog.css";

export default function ActivityLog() {
  return (
    <div className="activity-container">

      <h2>Activity Log</h2>

      <div className="activity-controls">
        <button className="filter-btn">Filters</button>
        <input className="search-box" placeholder="Task or submission ID" />
      </div>

      <div className="activity-table">
        <div className="activity-row header">
          <p>Project</p>
          <p>Task ID</p>
          <p>Activity Type</p>
          <p>Updated At</p>
          <p>Status</p>
        </div>

        <div className="empty-activity">
          <img
            src="https://dashboard.scale.com/assets/empty-activity.png"
            alt="empty"
          />
          <p>You have no completed tasks.</p>
        </div>
      </div>

    </div>
  );
}
