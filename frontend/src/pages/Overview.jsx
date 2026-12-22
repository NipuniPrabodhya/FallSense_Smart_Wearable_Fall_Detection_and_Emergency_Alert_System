import {
  Cpu,
  Activity,
  BellRing,
  BatteryCharging,
} from "lucide-react";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import StatCard from "../components/StatCard";

import {
  dashboardStats,
  accelerationData,
  weeklyFallData,
  recentEvents,
} from "../data/mockData";

export default function Overview() {
  return (
    <section className="page-container">
      <div className="page-heading">
        <h2>System Overview</h2>
        <p>
          Monitor wearable devices, motion activity
          and emergency events.
        </p>
      </div>

      {/* KPI Cards */}

      <div className="stats-grid">
        <StatCard
          title="Connected Devices"
          value={dashboardStats.connectedDevices}
          description="Simulated device connection"
          icon={<Cpu size={22} />}
          color="teal"
        />

        <StatCard
          title="Fall Events Today"
          value={dashboardStats.fallEventsToday}
          description="Potential fall detections"
          icon={<Activity size={22} />}
          color="amber"
        />

        <StatCard
          title="Active Alerts"
          value={dashboardStats.activeAlerts}
          description="Requires attention"
          icon={<BellRing size={22} />}
          color="red"
        />

        <StatCard
          title="Battery Level"
          value={`${dashboardStats.batteryLevel}%`}
          description="Simulated battery status"
          icon={<BatteryCharging size={22} />}
          color="blue"
        />
      </div>

      {/* Charts */}

      <div className="charts-grid">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Acceleration Monitoring</h3>
            <p>Simulated motion sensor readings</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={accelerationData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="time" fontSize={11} />

              <YAxis
                fontSize={11}
                unit="g"
                domain={[0, 4]}
              />

              <Tooltip />
              <Legend />

              <Line
                type="monotone"
                dataKey="acceleration"
                name="Acceleration (g)"
                stroke="#0d9488"
                strokeWidth={2}
                dot={false}
              />

              <Line
                type="linear"
                dataKey="threshold"
                name="Impact Threshold"
                stroke="#dc2626"
                strokeDasharray="5 5"
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Weekly Fall Statistics</h3>
            <p>Detected and cancelled fall events</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyFallData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="day" fontSize={11} />

              <YAxis
                fontSize={11}
                allowDecimals={false}
              />

              <Tooltip />
              <Legend />

              <Bar
                dataKey="falls"
                name="Detected Events"
                fill="#0d9488"
                radius={[4, 4, 0, 0]}
              />

              <Bar
                dataKey="cancelled"
                name="Cancelled"
                fill="#94a3b8"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Emergency Events */}

      <div className="dashboard-panel">
        <div className="panel-heading">
          <h3>Recent Emergency Events</h3>
          <p>Latest simulated fall and SOS events</p>
        </div>

        <div className="table-wrapper">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Event ID</th>
                <th>Device</th>
                <th>Event Type</th>
                <th>Time</th>
                <th>Acceleration</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recentEvents.map((event) => (
                <tr key={event.id}>
                  <td>{event.id}</td>
                  <td>{event.device}</td>
                  <td>{event.type}</td>
                  <td>{event.time}</td>

                  <td>
                    {event.acceleration === null
                      ? "—"
                      : `${event.acceleration.toFixed(2)} g`}
                  </td>

                  <td>
                    <span
                      className={`status-badge ${event.status.toLowerCase()}`}
                    >
                      {event.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}