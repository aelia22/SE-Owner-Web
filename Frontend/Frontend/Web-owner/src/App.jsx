import { BrowserRouter, Routes, Route } from "react-router-dom";

import OwnerDashboard from "./pages/OwnerDashboard";
import DashboardPage from "./pages/DashboardPage";
import ManagementPage from "./pages/ManagementPage";
import ReportPage from "./pages/ReportPage";
import LogsPage from "./pages/LogsPage";
import SettingsPage from "./pages/SettingsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PARENT LAYOUT */}
        <Route path="/" element={<OwnerDashboard />}>

          {/* CHILD ROUTES */}
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="management" element={<ManagementPage />} />
          <Route path="reports" element={<ReportPage />} />
          <Route path="logs" element={<LogsPage />} />
          <Route path="settings" element={<SettingsPage />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}