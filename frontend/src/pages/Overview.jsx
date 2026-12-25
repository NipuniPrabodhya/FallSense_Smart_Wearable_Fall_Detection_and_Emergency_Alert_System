import { useEffect, useState } from "react";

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
  analyticsApi,
  motionApi,
  alertApi,
  DATA_SOURCE,
} from "../services/api";

import {
  SOCKET_EVENTS,
  subscribeToEvent,
} from "../services/socket";

const DEVICE_ID = "FallSense-001";

export default function Overview() {

  const [stats, setStats] = useState(null);
  const [motion, setMotion] = useState([]);
  const [trends, setTrends] = useState([]);
  const [events, setEvents] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {

    let active = true;
    let loading = false;

    const loadDashboard = async () => {

      if (loading) return;

      loading = true;

      try {

        const [overview, analytics, alerts, readings] =
          await Promise.all([
            analyticsApi.getOverview(),
            analyticsApi.getFalls(7),
            alertApi.getAll({ limit: 5 }),
            motionApi.getHistory(DEVICE_ID, 20),
          ]);

        if (!active) return;

        setStats(overview);
        setTrends(analytics.dailyTrends || []);
        setEvents(alerts.alerts || []);

        setMotion(
          (readings || []).map((reading) => ({
            time: new Date(
              reading.timestamp
            ).toLocaleTimeString(),

            acceleration:
              reading.accelerationMagnitude ??
              Math.hypot(
                reading.ax,
                reading.ay,
                reading.az
              ),
          }))
        );

        setError("");

      } catch (err) {

        if (active) {
          setError(err.message);
        }

      } finally {
        loading = false;
      }
    };

    loadDashboard();

    const timer = setInterval(
      loadDashboard,
      5000
    );

    const subscriptions = [
      SOCKET_EVENTS.FALL_DETECTED,
      SOCKET_EVENTS.ALERT_CREATED,
      SOCKET_EVENTS.ALERT_UPDATED,
      SOCKET_EVENTS.DEVICE_HEARTBEAT,
      SOCKET_EVENTS.DEVICE_UPDATED,
      "connect",
    ].map((event) =>
      subscribeToEvent(event, loadDashboard)
    );

    return () => {
      active = false;
      clearInterval(timer);

      subscriptions.forEach(
        (unsubscribe) => unsubscribe()
      );
    };

  }, []);

  return (
    <section className="page-container">

      <div className="page-heading">
        <h2>System Overview</h2>
        <p>
          Monitor wearable devices, motion activity
          and emergency events.
        </p>
        <p>Event data source: {DATA_SOURCE}</p>
      </div>

      {error && (
        <p role="alert" style={{ color: "#dc2626" }}>
          Connection error: {error}.
          Displayed data may be outdated.
        </p>
      )}

      {!stats && !error && (
        <p>Loading dashboard data...</p>
      )}

      <div className="stats-grid">

        <StatCard
          title="Connected Devices"
          value={stats?.devices.online ?? "—"}
          description="Devices with recent heartbeats"
          icon={<Cpu size={22} />}
          color="teal"
        />

        <StatCard
          title="Fall Events Today"
          value={stats?.falls.today ?? "—"}
          description="Recorded potential fall events"
          icon={<Activity size={22} />}
          color="amber"
        />

        <StatCard
          title="Active Alerts"
          value={stats?.alerts.active ?? "—"}
          description={
            DATA_SOURCE === "simulation"
              ? "Simulated alerts"
              : "Unacknowledged alerts"
          }
          icon={<BellRing size={22} />}
          color="red"
        />

        <StatCard
          title="Average Battery Level"
          value={
            stats?.devices.averageBattery != null
              ? `${stats.devices.averageBattery}%`
              : "—"
          }
          description="Reported device battery level"
          icon={<BatteryCharging size={22} />}
          color="blue"
        />

      </div>

      <div className="charts-grid">

        <div className="dashboard-panel">

          <div className="panel-heading">
            <h3>Acceleration Monitoring</h3>
            <p>Stored telemetry — source unverified</p>
          </div>

          {motion.length === 0 && (
            <p>No motion readings available.</p>
          )}

          <ResponsiveContainer width="100%" height={280}>

            <LineChart data={motion}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="time" fontSize={11} />

              <YAxis fontSize={11} unit="g" />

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
            <p>Last seven days of recorded events</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>

            <BarChart data={trends}>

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
                name="Fall Events"
                fill="#0d9488"
                radius={[4, 4, 0, 0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </div>

      </div>

      <div className="dashboard-panel">

        <div className="panel-heading">
          <h3>Recent Emergency Events</h3>
          <p>Latest {DATA_SOURCE} fall and SOS events</p>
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

              {events.length === 0 && (
                <tr>
                  <td colSpan={6}>
                    No emergency events available.
                  </td>
                </tr>
              )}

              {events.map((event) => (
                <tr key={event.id}>

                  <td>{event.eventId}</td>
                  <td>{event.deviceId}</td>
                  <td>{event.type}</td>

                  <td>
                    {new Date(
                      event.timestamp
                    ).toLocaleString()}
                  </td>

                  <td>
                    {event.acceleration == null
                      ? "—"
                      : `${Number(event.acceleration).toFixed(2)} g`}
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