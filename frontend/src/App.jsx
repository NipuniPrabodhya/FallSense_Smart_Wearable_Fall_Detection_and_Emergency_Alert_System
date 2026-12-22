import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Overview from "./pages/Overview";
import LiveMonitoring from "./pages/LiveMonitoring";
import FallHistory from "./pages/FallHistory";
import EmergencyAlerts from "./pages/EmergencyAlerts";
import Analytics from "./pages/Analytics";
import Devices from "./pages/Devices";
import Settings from "./pages/Settings";

import "./styles/dashboard.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Overview />} />

          <Route
            path="monitoring"
            element={<LiveMonitoring />}
          />

          <Route
            path="history"
            element={<FallHistory />}
          />

          <Route
            path="alerts"
            element={<EmergencyAlerts />}
          />

          <Route
            path="analytics"
            element={<Analytics />}
          />

          <Route
            path="devices"
            element={<Devices />}
          />

          <Route
            path="settings"
            element={<Settings />}
          />

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;