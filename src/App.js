import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";

import OrvionLayout from "./components/OrvionLayout";

import Dashboard from "./pages/Dashboard";
import ActivityLog from "./pages/ActivityLog";
import StudioManagement from "./pages/StudioManagement";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Pages */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Layout */}
        <Route element={<OrvionLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/activity-log" element={<ActivityLog />} />
          <Route path="/studio-management" element={<StudioManagement />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
