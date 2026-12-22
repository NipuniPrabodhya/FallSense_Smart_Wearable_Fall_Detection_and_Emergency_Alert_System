import { NavLink } from "react-router-dom";
import {
  Activity,
  LayoutDashboard,
  Radio,
  History,
  BellRing,
  ChartNoAxesCombined,
  Cpu,
  Settings,
} from "lucide-react";

const navigationItems = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Live Monitoring", path: "/monitoring", icon: Radio },
  { name: "Fall History", path: "/history", icon: History },
  { name: "Emergency Alerts", path: "/alerts", icon: BellRing },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "Devices", path: "/devices", icon: Cpu },
  { name: "Settings", path: "/settings", icon: Settings },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <Activity size={26} />
        </div>

        <div>
          <h2>FallSense</h2>
          <p>Wearable Monitoring</p>
        </div>
      </div>

      <div className="sidebar-label">MONITORING SYSTEM</div>

      <nav className="sidebar-nav" aria-label="Main navigation">
        {navigationItems.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            title={name}
            aria-label={name}
            className={({ isActive }) =>
              `nav-item ${isActive ? "active" : ""}`
            }
            
          >
            <Icon size={20} />
            <span>{name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-version">
          <span>FallSense System</span>
          <small>Version 0.1.0</small>
        </div>
      </div>
    </aside>
  );
}

