import { useState } from "react";

import {
  Activity,
  MoveVertical,
  RotateCw,
  Radio,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";

import StatCard from "../components/StatCard";
import { DEVICE_ID, motionApi } from "../services/api";
import { SOCKET_EVENTS } from "../services/socket";
import { adaptMotion, formatMetric } from "../services/dataAdapters";
import useResource from "../hooks/useResource";
import ResourceNotice from "../components/ResourceNotice";

const MAX_READINGS = 30;
const events = [SOCKET_EVENTS.MOTION_UPDATE];

async function loadReadings() {
  const readings = await motionApi.getHistory(DEVICE_ID, MAX_READINGS);
  return readings.map(adaptMotion);
}

export default function LiveMonitoring() {
  const [isRunning, setIsRunning] = useState(true);
  const resource = useResource(loadReadings, {
    events,
    interval: 5000,
    enabled: isRunning,
  });
  const readings = resource.data || [];
  const latest = readings.at(-1);
  const impactDetected = latest?.status === "Potential Impact";

  function refreshMonitoring() {
    setIsRunning(true);
    resource.refresh();
  }

  return (
    <section className="page-container">

      {/* Page heading */}

      <div className="monitoring-heading">
        <div className="page-heading">
          <h2>Live Monitoring</h2>
          <p>
            Monitor acceleration, orientation
            and motion sensor activity.
          </p>
        </div>

        <div className="monitoring-actions">
          <button
            className="monitor-button primary"
            onClick={() => setIsRunning(!isRunning)}
          >
            {isRunning
              ? <Pause size={16} />
              : <Play size={16} />}

            {isRunning ? "Pause" : "Resume"}
          </button>

          <button
            className="monitor-button secondary"
            onClick={refreshMonitoring}
          >
            <RotateCcw size={16} />
            Refresh
          </button>
        </div>
      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />
        Backend telemetry — physical or test origin is not yet verified.
      </div>

      <ResourceNotice resource={resource} />
      {resource.data?.length === 0 && <p>No stored motion readings.</p>}

      {/* KPI cards */}

      <div className="stats-grid">
        <StatCard
          title="Acceleration Magnitude"
          value={formatMetric(latest?.acceleration, 2, "g")}
          description="Combined three-axis acceleration"
          icon={<Activity size={22} />}
          color="teal"
        />

        <StatCard
          title="Pitch Angle"
          value={formatMetric(latest?.pitch, 1, "°")}
          description="Forward and backward tilt"
          icon={<MoveVertical size={22} />}
          color="blue"
        />

        <StatCard
          title="Roll Angle"
          value={formatMetric(latest?.roll, 1, "°")}
          description="Sideways tilt"
          icon={<RotateCw size={22} />}
          color="blue"
        />

        <StatCard
          title="Motion Status"
          value={latest?.status ?? "No data"}
          description="Acceleration-based classification"
          icon={<Radio size={22} />}
          color={impactDetected ? "red" : "teal"}
        />
      </div>

      {/* Accelerometer and gyroscope */}

      <div className="charts-grid">

        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Accelerometer Readings</h3>
            <p>Three-axis acceleration in g</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={readings}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="time" fontSize={10} />
              <YAxis fontSize={11} unit="g" />
              <Tooltip />
              <Legend />

              <Line
                type="linear"
                dataKey="ax"
                name="X-axis"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />

              <Line
                type="linear"
                dataKey="ay"
                name="Y-axis"
                stroke="#d97706"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />

              <Line
                type="linear"
                dataKey="az"
                name="Z-axis"
                stroke="#0d9488"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Gyroscope Readings</h3>
            <p>Angular velocity in degrees per second</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={readings}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="time" fontSize={10} />
              <YAxis fontSize={11} unit="°/s" />
              <Tooltip />
              <Legend />

              <Line
                dataKey="gx"
                name="X-axis"
                stroke="#2563eb"
                dot={false}
                strokeWidth={2}
                isAnimationActive={false}
              />

              <Line
                dataKey="gy"
                name="Y-axis"
                stroke="#d97706"
                dot={false}
                strokeWidth={2}
                isAnimationActive={false}
              />

              <Line
                dataKey="gz"
                name="Z-axis"
                stroke="#0d9488"
                dot={false}
                strokeWidth={2}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Acceleration magnitude and orientation */}

      <div className="charts-grid">

        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Acceleration Magnitude</h3>
            <p>Fixed prototype impact threshold (not a fall diagnosis)</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={readings}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="time" fontSize={10} />

              <YAxis
                fontSize={11}
                unit="g"
                domain={[0, "auto"]}
              />

              <Tooltip />
              <Legend />

              <ReferenceLine
                y={2.5}
                stroke="#dc2626"
                strokeDasharray="5 5"
                label={{
                  value: "Impact threshold",
                  position: "insideTopRight",
                  fontSize: 10,
                  fill: "#dc2626",
                }}
              />

              <Line
                dataKey="acceleration"
                name="Magnitude"
                stroke="#0d9488"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-panel">
          <div className="panel-heading">
            <h3>Body Orientation</h3>
            <p>Estimated pitch and roll angles</p>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={readings}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#e2e8f0"
              />

              <XAxis dataKey="time" fontSize={10} />
              <YAxis fontSize={11} unit="°" />
              <Tooltip />
              <Legend />

              <Line
                dataKey="pitch"
                name="Pitch"
                stroke="#2563eb"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />

              <Line
                dataKey="roll"
                name="Roll"
                stroke="#0d9488"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Monitoring information */}

      <div className="dashboard-panel">
        <div className="panel-heading">
          <h3>Monitoring Information</h3>
          <p>Current motion data stream configuration</p>
        </div>

        <div className="monitoring-details">

          <div>
            <span>Device ID</span>
            <strong>{DEVICE_ID}</strong>
          </div>

          <div>
            <span>Data Source</span>
            <strong>Unverified telemetry</strong>
          </div>

          <div>
            <span>Monitoring Status</span>
            <strong>
              {isRunning ? "Running" : "Paused"}
            </strong>
          </div>

          <div>
            <span>Update Interval</span>
            <strong>Events / 5s polling</strong>
          </div>

          <div>
            <span>Buffered Readings</span>
            <strong>{readings.length} / 30</strong>
          </div>

          <div>
            <span>Impact Threshold</span>
            <strong>2.5 g</strong>
          </div>

          <div>
            <span>Last Update</span>
            <strong>{latest?.time ?? "—"}</strong>
          </div>

        </div>
      </div>

    </section>
  );
}