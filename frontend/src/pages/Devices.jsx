import { useState } from "react";

import {
  Cpu,
  Wifi,
  WifiOff,
  BatteryCharging,
  CheckCircle,
  Clock,
  Radio,
  RotateCcw,
} from "lucide-react";

import StatCard from "../components/StatCard";

import { devicesData } from "../data/mockData";

import {
  getDeviceStatistics,
  toggleDeviceConnection,
  getBatteryStatus,
  getDeviceDiagnostics,
} from "../services/deviceService";

export default function Devices() {
  const [devices, setDevices] = useState(
    () => devicesData
  );

  const statistics = getDeviceStatistics(devices);

  function toggleConnection(id) {
    setDevices((previous) =>
      toggleDeviceConnection(previous, id)
    );
  }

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
          onClick={() => setDevices(devicesData)}
        >
          <RotateCcw size={16} />
          Reset Simulation
        </button>

      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />

        Simulation Mode — device connectivity,
        battery values and diagnostics are
        demonstration data.
      </div>

      {/* Device statistics */}

      <div className="stats-grid">

        <StatCard
          title="Total Devices"
          value={statistics.total}
          description="Registered demo devices"
          icon={<Cpu size={22} />}
          color="teal"
        />

        <StatCard
          title="Online Devices"
          value={statistics.online}
          description="Simulated active connections"
          icon={<Wifi size={22} />}
          color="teal"
        />

        <StatCard
          title="Offline Devices"
          value={statistics.offline}
          description="Simulated disconnected devices"
          icon={<WifiOff size={22} />}
          color="amber"
        />

        <StatCard
          title="Average Battery"
          value={`${statistics.averageBattery}%`}
          description="Last reported demo battery level"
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

            const batteryStatus =
              getBatteryStatus(device.battery);

            const diagnostics =
              getDeviceDiagnostics(device);

            return (
              <article
                key={device.id}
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
                      <p>{device.id}</p>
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
                      {device.battery}%
                    </strong>

                  </div>

                  <div
                    className="battery-track"
                    role="progressbar"
                    aria-label="Simulated battery level"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={device.battery}
                  >
                    <div
                      className={
                        `battery-fill ${batteryStatus.color}`
                      }
                      style={{
                        width: `${device.battery}%`,
                      }}
                    />
                  </div>

                  <p>
                    {batteryStatus.label} — simulated
                    battery measurement
                  </p>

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
                      device.firmware,
                    ],
                    [
                      "Communication",
                      device.communication,
                    ],
                    [
                      "Sampling Target",
                      `${device.samplingTarget} Hz`,
                    ],
                    [
                      "Dashboard Interval",
                      `${device.dashboardInterval} ms`,
                    ],
                    [
                      "Device Location",
                      device.location,
                    ],
                    [
                      "Data Source",
                      device.dataSource,
                    ],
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

                {/* Device actions */}

                <div className="device-actions">

                  <button
                    className={
                      `monitor-button ${online ? "warning" : "primary"}`
                    }
                    onClick={() =>
                      toggleConnection(device.id)
                    }
                  >
                    {online
                      ? <WifiOff size={16} />
                      : <Wifi size={16} />}

                    {online
                      ? "Simulate Disconnection"
                      : "Simulate Reconnection"}
                  </button>

                </div>

                {/* Device diagnostics */}

                <div className="device-diagnostics">

                  <div className="panel-heading">
                    <h3>Hardware Diagnostics</h3>

                    <p>
                      Demonstration component status
                    </p>
                  </div>

                  {diagnostics.map((diagnostic) => (
                    <div
                      className="diagnostic-row"
                      key={diagnostic.name}
                    >

                      <div className="diagnostic-name">

                        {diagnostic.status === "Simulated OK"
                          ? (
                            <CheckCircle
                              size={18}
                              className="diagnostic-success"
                            />
                          )
                          : (
                            <Clock
                              size={18}
                              className="diagnostic-pending"
                            />
                          )}

                        <span>{diagnostic.name}</span>

                      </div>

                      <span
                        className={
                          `status-badge ${
                            diagnostic.status === "Simulated OK"
                              ? "online"
                              : "offline"
                          }`
                        }
                      >
                        {diagnostic.status}
                      </span>

                    </div>
                  ))}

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