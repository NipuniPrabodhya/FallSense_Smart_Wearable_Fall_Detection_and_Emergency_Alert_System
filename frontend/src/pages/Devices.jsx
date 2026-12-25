import {
  Cpu,
  Wifi,
  WifiOff,
  BatteryCharging,
  Radio,
  RotateCcw,
} from "lucide-react";

import StatCard from "../components/StatCard";

import { deviceApi } from "../services/api";
import { SOCKET_EVENTS } from "../services/socket";
import useResource from "../hooks/useResource";
import ResourceNotice from "../components/ResourceNotice";

const events = [SOCKET_EVENTS.DEVICE_HEARTBEAT, SOCKET_EVENTS.DEVICE_UPDATED];

export default function Devices() {
  const resource = useResource(deviceApi.getAll, { events, interval: 5000 });
  const devices = resource.data || [];

  const online = devices.filter((device) => device.status === "Online").length;
  const batteries = devices.map((device) => device.batteryLevel).filter(Number.isFinite);
  const averageBattery = batteries.length
    ? Math.round(batteries.reduce((sum, value) => sum + value, 0) / batteries.length)
    : null;

  const statistics = {
    total: devices.length,
    online,
    offline: devices.length - online,
    averageBattery,
  };

  return (
    <section className="page-container">

      {/* Page heading */}

      <div className="monitoring-heading">

        <div className="page-heading">
          <h2>Device Management</h2>

          <p>
            Monitor wearable device connectivity,
            battery status and hardware information.
          </p>
        </div>

        <button
          className="monitor-button secondary"
          onClick={resource.refresh}
        >
          <RotateCcw size={16} />
          Refresh Devices
        </button>

      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />

        Connectivity is based on server heartbeats. Physical identity and hardware health are not verified.
      </div>

      <ResourceNotice resource={resource} />

      {/* Device statistics */}

      <div className="stats-grid">

        <StatCard
          title="Total Devices"
          value={resource.data ? statistics.total : "—"}
          description="Registered backend devices"
          icon={<Cpu size={22} />}
          color="teal"
        />

        <StatCard
          title="Online Devices"
          value={resource.data ? statistics.online : "—"}
          description="Recent heartbeats"
          icon={<Wifi size={22} />}
          color="teal"
        />

        <StatCard
          title="Offline Devices"
          value={resource.data ? statistics.offline : "—"}
          description="Heartbeat timeout or never seen"
          icon={<WifiOff size={22} />}
          color="amber"
        />

        <StatCard
          title="Average Battery"
          value={statistics.averageBattery != null ? `${statistics.averageBattery}%` : "—"}
          description="Mean of reported battery values"
          icon={<BatteryCharging size={22} />}
          color="blue"
        />

      </div>

      {/* Registered devices */}

      <div className="dashboard-panel">

        <div className="panel-heading">
          <h3>Registered Wearable Devices</h3>

          <p>
            Hardware configuration and device status
          </p>
        </div>

        <div className="device-list">

          {devices.map((device) => {
            const online =
              device.status === "Online";

            return (
              <article
                key={device.deviceId}
                className="device-card"
              >

                {/* Device header */}

                <div className="device-card-header">

                  <div className="device-identity">

                    <div className="device-icon">
                      <Cpu size={28} />
                    </div>

                    <div>
                      <h3>{device.name}</h3>
                      <p>{device.deviceId}</p>
                    </div>

                  </div>

                  <span
                    className={
                      `status-badge ${online ? "online" : "offline"}`
                    }
                  >
                    {online
                      ? <Wifi size={14} />
                      : <WifiOff size={14} />}

                    {device.status}
                  </span>

                </div>

                {/* Battery monitoring */}

                <div className="device-battery">

                  <div className="battery-heading">

                    <span>
                      <BatteryCharging size={18} />
                      Battery Level
                    </span>

                    <strong>
                      {device.batteryLevel == null ? "Not reported" : `${device.batteryLevel}%`}
                    </strong>

                  </div>

                  {Number.isFinite(device.batteryLevel) && (
                    <div
                      className="battery-track"
                      role="progressbar"
                      aria-label="Reported battery level"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={device.batteryLevel}
                    >
                      <div
                        className={`battery-fill ${device.batteryLevel < 20 ? "red" : device.batteryLevel < 50 ? "amber" : "teal"}`}
                        style={{ width: `${device.batteryLevel}%` }}
                      />
                    </div>
                  )}

                  <p>Last reported battery measurement</p>

                </div>

                {/* Device information */}

                <div className="monitoring-details">

                  {[
                    [
                      "Microcontroller",
                      device.microcontroller,
                    ],
                    [
                      "Motion Sensor",
                      device.sensor,
                    ],
                    [
                      "Firmware Version",
                      device.firmwareVersion,
                    ],
                    [
                      "Communication",
                      device.communication,
                    ],
                    [
                      "Sampling Target",
                      `${device.samplingTarget} Hz`,
                    ], 
                    ["Last Heartbeat", device.lastSeen
                      ? new Date(device.lastSeen).toLocaleString("en-GB", { timeZone: "Asia/Colombo" })
                      : "Never received"],
                    [
                      "Connection Status",
                      device.status,
                    ],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <span>{label}</span>
                      <strong>{value}</strong>
                    </div>
                  ))}

                </div>

                <div className="device-diagnostics">
                  <div className="panel-heading">
                    <h3>Hardware Diagnostics</h3>
                    <p>Component self-tests are not available yet.</p>
                  </div>
                </div>

              </article>
            );
          })}

          {devices.length === 0 && (
            <div className="empty-state">
              <Cpu size={34} />
              <h3>No registered devices</h3>
              <p>Wearable devices will appear here.</p>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}