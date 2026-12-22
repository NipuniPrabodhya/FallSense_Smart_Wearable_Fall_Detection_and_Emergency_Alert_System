import { useEffect, useRef, useState } from "react";

import {
  Activity,
  MoveVertical,
  RotateCw,
  Radio,
  Play,
  Pause,
  Zap,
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
import { generateMotionData } from "../services/motionSimulator";

const MAX_READINGS = 30;

export default function LiveMonitoring() {
  const [isRunning, setIsRunning] = useState(true);

  const [readings, setReadings] = useState(
    () => [generateMotionData()]
  );

  const impactRequested = useRef(false);

  const latest = readings[readings.length - 1];

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const mode = impactRequested.current
        ? "impact"
        : "normal";

      impactRequested.current = false;

      const nextReading = generateMotionData(mode);

      setReadings((previous) =>
        [...previous, nextReading].slice(-MAX_READINGS)
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const simulateImpact = () => {
    impactRequested.current = true;
    setIsRunning(true);
  };

  const resetMonitoring = () => {
    impactRequested.current = false;
    setReadings([generateMotionData()]);
  };

  const impactDetected =
    latest.status === "Potential Impact";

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
            className="monitor-button warning"
            onClick={simulateImpact}
          >
            <Zap size={16} />
            Simulate Impact
          </button>

          <button
            className="monitor-button secondary"
            onClick={resetMonitoring}
          >
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />
        Simulation Mode — displaying generated
        motion data, not actual ESP32 readings.
      </div>

      {/* KPI cards */}

      <div className="stats-grid">
        <StatCard
          title="Acceleration Magnitude"
          value={`${latest.acceleration.toFixed(2)} g`}
          description="Combined three-axis acceleration"
          icon={<Activity size={22} />}
          color="teal"
        />

        <StatCard
          title="Pitch Angle"
          value={`${latest.pitch.toFixed(1)}°`}
          description="Forward and backward tilt"
          icon={<MoveVertical size={22} />}
          color="blue"
        />

        <StatCard
          title="Roll Angle"
          value={`${latest.roll.toFixed(1)}°`}
          description="Sideways tilt"
          icon={<RotateCw size={22} />}
          color="blue"
        />

        <StatCard
          title="Motion Status"
          value={latest.status}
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
            <p>Impact threshold monitoring</p>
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
                domain={[0, 5]}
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
            <strong>FallSense-001</strong>
          </div>

          <div>
            <span>Data Source</span>
            <strong>Simulation</strong>
          </div>

          <div>
            <span>Monitoring Status</span>
            <strong>
              {isRunning ? "Running" : "Paused"}
            </strong>
          </div>

          <div>
            <span>Update Interval</span>
            <strong>1000 ms</strong>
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
            <strong>{latest.time}</strong>
          </div>

        </div>
      </div>

    </section>
  );
}