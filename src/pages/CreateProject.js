import React from "react";

export default function CreateProject() {
  return (
    <div className="container mt-5">
      <h2>Create Project</h2>

      <input className="form-control mt-3" placeholder="Project Name" />
      <textarea className="form-control mt-3" placeholder="Description"></textarea>

      <button className="btn btn-primary w-100 mt-4">
        Create Project
      </button>
    </div>
  );
}
