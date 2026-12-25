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

import { analyticsApi, motionApi, alertApi, DEVICE_ID, DATA_SOURCE } from "../services/api";
import { SOCKET_EVENTS } from "../services/socket";
import { adaptMotion } from "../services/dataAdapters";
import useResource from "../hooks/useResource";
import ResourceNotice from "../components/ResourceNotice";

const events = [
  SOCKET_EVENTS.FALL_DETECTED,
  SOCKET_EVENTS.ALERT_CREATED,
  SOCKET_EVENTS.ALERT_UPDATED,
  SOCKET_EVENTS.DEVICE_HEARTBEAT,
  SOCKET_EVENTS.DEVICE_UPDATED,
];

async function loadOverview() {
  const [stats, trends, alerts] = await Promise.all([
    analyticsApi.getOverview(),
    analyticsApi.getFalls(7),
    alertApi.getAll({ limit: 5 }),
  ]);

  return {
    stats,
    weeklyFallData: trends.dailyTrends,
    recentEvents: alerts.alerts,
  };
}

async function loadMotion() {
  const readings = await motionApi.getHistory(DEVICE_ID, 20);
  return readings.map(adaptMotion);
}

export default function Overview() {
  const overview = useResource(loadOverview, { events, interval: 5000 });
  const motion = useResource(loadMotion, { interval: 5000 });

  const stats = overview.data?.stats;
  const accelerationData = motion.data || [];
  const weeklyFallData = overview.data?.weeklyFallData || [];
  const recentEvents = overview.data?.recentEvents || [];

  return (
    <section className="page-container">
      <div className="page-heading">
        <h2>System Overview</h2>
        <p>
          Monitor wearable devices, motion activity
          and emergency events.
        </p>
      </div>

      <p>Event source: {DATA_SOURCE} · Motion device: {DEVICE_ID}</p>
      <ResourceNotice resource={overview} />

      {/* KPI Cards */}

      <div className="stats-grid">
        <StatCard
          title="Connected Devices"
          value={stats?.devices.online ?? "—"}
          description="Recent heartbeat (source unverified)"
          icon={<Cpu size={22} />}
          color="teal"
        />

        <StatCard
          title="Fall Events Today"
          value={stats?.falls.today ?? "—"}
          description="Potential fall detections"
          icon={<Activity size={22} />}
          color="amber"
        />

        <StatCard
          title="Active Alerts"
          value={stats?.alerts.active ?? "—"}
          description="Unacknowledged events in selected source"
          icon={<BellRing size={22} />}
          color="red"
        />

        <StatCard
          title="Battery Level"
          value={stats?.devices.averageBattery != null ? `${stats.devices.averageBattery}%` : "—"}
          description="Reported average battery"
          icon={<BatteryCharging size={22} />}
          color="blue"
        />
      </div>

      {/* Charts */}

      <div className="charts-grid">
        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Acceleration Monitoring</h3>
            <p>Stored telemetry — source unverified</p>
            <ResourceNotice resource={motion} />
            {motion.data?.length === 0 && <p>No stored readings.</p>}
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
                domain={[0, "auto"]}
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
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Weekly Fall Statistics</h3>
            <p>Recorded events, including cancelled</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyFallData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="date" fontSize={11} />

              <YAxis
                fontSize={11}
                allowDecimals={false}
              />

              <Tooltip />
              <Legend />

              <Bar
                dataKey="count"
                name="Recorded Events"
                fill="#0d9488"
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
          <p>Latest fall and SOS events for selected source</p>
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
              {recentEvents.length === 0 && <tr><td colSpan={6}>No records loaded.</td></tr>}
              {recentEvents.map((event) => (
                <tr key={event.id}>
                  <td>{event.eventId}</td>
                  <td>{event.deviceId}</td>
                  <td>{event.type}</td>
                  <td>{new Date(event.timestamp).toLocaleString("en-GB", { timeZone: "Asia/Colombo" })}</td>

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