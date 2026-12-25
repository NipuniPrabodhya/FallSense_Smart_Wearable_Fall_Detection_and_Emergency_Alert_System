import { useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { DATA_SOURCE } from "../services/api";
import { subscribeToConnection, getConnectionSnapshot } from "../services/socket";
import { Bell, UserCircle, Wifi } from "lucide-react";

export default function Header() {
  const connected = useSyncExternalStore(subscribeToConnection, getConnectionSnapshot);

  return (
    <header className="dashboard-header">
      <div className="header-title">
        <h1>Monitoring Dashboard</h1>
        <p>Wearable Fall Detection System</p>
      </div>

      <div className="header-actions">
        <div className="connection-status">
          <Wifi size={16} />
          <span>{DATA_SOURCE === "simulation" ? "Simulation" : "Device events"} · {connected ? "Connected" : "Disconnected"}</span>
        </div>

        <Link to="/alerts" className="notification-icon" title="Notifications" aria-label="Emergency alerts">
          <Bell size={22} />
        </Link>

        <div className="header-divider" />

        <div className="user-profile">
          <UserCircle size={32} />

          <div className="user-details">
            <span>Local dashboard</span>
            <small>Prototype</small>
          </div>
        </div>
      </div>
    </header>
  );
}