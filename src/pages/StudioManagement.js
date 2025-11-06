import React from "react";
import OrvionLayout from "../components/OrvionLayout";

export default function StudioManagement() {
  return (
    <OrvionLayout>
      <div className="content-wrapper">

        <h2>Labeling Team</h2>

        <div className="card mt-4 p-4">
          <table className="table">
            <thead>
              <tr>
                <th>Email</th>
                <th>Role</th>
                <th>Assigned Projects</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>myselfabrar.23@gmail.com</td>
                <td>Admin</td>
                <td>+ Assign project</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>
    </OrvionLayout>
  );
}
