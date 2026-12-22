import { Bell, UserCircle, Wifi } from "lucide-react";

export default function Header() {
  return (
    <header className="dashboard-header">
      <div className="header-title">
        <h1>Monitoring Dashboard</h1>
        <p>Wearable Fall Detection System</p>
      </div>

      <div className="header-actions">
        <div className="connection-status">
          <Wifi size={16} />
          <span>Demo Mode</span>
        </div>

        <div className="notification-icon" title="Notifications">
          <Bell size={22} />
        </div>

        <div className="header-divider" />

        <div className="user-profile">
          <UserCircle size={32} />

          <div className="user-details">
            <span>Administrator</span>
            <small>System Admin</small>
          </div>
        </div>
      </div>
    </header>
  );
}