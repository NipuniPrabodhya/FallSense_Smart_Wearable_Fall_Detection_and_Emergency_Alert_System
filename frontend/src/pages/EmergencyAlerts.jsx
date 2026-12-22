import { useState } from "react";

import {
  BellRing,
  Activity,
  Siren,
  Clock,
  CheckCircle,
  XCircle,
  RotateCcw,
  Radio,
  AlertTriangle,
} from "lucide-react";

import StatCard from "../components/StatCard";

import {
  emergencyAlertsData,
} from "../data/mockData";

import {
  createEmergencyAlert,
  updateAlertStatus,
  getAlertStatistics,
} from "../services/alertService";

export default function EmergencyAlerts() {
  const [alerts, setAlerts] = useState(
    () => emergencyAlertsData
  );

  const [filter, setFilter] = useState("All");

  const statistics = getAlertStatistics(alerts);

  const displayedAlerts = alerts.filter(
    (alert) =>
      filter === "All" || alert.status === filter
  );

  function simulateAlert(type) {
    const newAlert = createEmergencyAlert(type);

    setAlerts((previous) => [
      newAlert,
      ...previous,
    ]);

    setFilter("All");
  }

  function changeStatus(id, status) {
    setAlerts((previous) =>
      updateAlertStatus(previous, id, status)
    );
  }

  function resetAlerts() {
    setAlerts(emergencyAlertsData);
    setFilter("All");
  }

  return (
    <section className="page-container">

      {/* Page heading */}

      <div className="monitoring-heading">
        <div className="page-heading">
          <h2>Emergency Alerts</h2>

          <p>
            Monitor, acknowledge and manage
            emergency events.
          </p>
        </div>

        <div className="monitoring-actions">

          <button
            className="monitor-button danger"
            onClick={() =>
              simulateAlert("Manual SOS")
            }
          >
            <Siren size={17} />
            Simulate SOS
          </button>

          <button
            className="monitor-button warning"
            onClick={() =>
              simulateAlert("Potential Fall")
            }
          >
            <Activity size={17} />
            Simulate Fall
          </button>

          <button
            className="monitor-button secondary"
            onClick={resetAlerts}
          >
            <RotateCcw size={16} />
            Reset
          </button>

        </div>
      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />

        Simulation Mode — emergency alerts are
        generated locally for demonstration.
        No external notifications are sent.
      </div>

      {/* Alert statistics */}

      <div className="stats-grid">

        <StatCard
          title="Active Alerts"
          value={statistics.active}
          description="Requires attention"
          icon={<BellRing size={22} />}
          color="red"
        />

        <StatCard
          title="Acknowledged"
          value={statistics.acknowledged}
          description="Alerts under review"
          icon={<Clock size={22} />}
          color="amber"
        />

        <StatCard
          title="Resolved"
          value={statistics.resolved}
          description="Handled emergency events"
          icon={<CheckCircle size={22} />}
          color="teal"
        />

        <StatCard
          title="Cancelled"
          value={statistics.cancelled}
          description="Dismissed emergency events"
          icon={<XCircle size={22} />}
          color="blue"
        />

      </div>

      {/* Active alert notification */}

      {statistics.active > 0 && (
        <div
          className="active-alert-notice"
          role="status"
        >
          <AlertTriangle size={24} />

          <div>
            <strong>
              {statistics.active} active emergency{" "}
              {statistics.active === 1
                ? "alert"
                : "alerts"}
            </strong>

            <p>
              Review the simulated events below.
            </p>
          </div>
        </div>
      )}

      {/* Emergency alert records */}

      <div className="dashboard-panel">

        <div className="alert-panel-heading">

          <div className="panel-heading">
            <h3>Emergency Alert Records</h3>

            <p>
              Manage detected fall events and
              manual SOS requests.
            </p>
          </div>

          <div className="filter-group">
            <label htmlFor="alert-filter">
              Filter by Status
            </label>

            <select
              id="alert-filter"
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value)
              }
            >
              <option value="All">
                All Statuses
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Acknowledged">
                Acknowledged
              </option>

              <option value="Resolved">
                Resolved
              </option>

              <option value="Cancelled">
                Cancelled
              </option>
            </select>
          </div>

        </div>

        <div className="alert-list">

          {displayedAlerts.map((alert) => (
            <article
              key={alert.id}
              className={
                `alert-card ${alert.status.toLowerCase()}`
              }
            >

              <div className="alert-card-header">

                <div className="alert-card-title">

                  <div className="alert-type-icon">
                    {alert.type === "Manual SOS"
                      ? <Siren size={24} />
                      : <Activity size={24} />}
                  </div>

                  <div>
                    <h4>{alert.type}</h4>

                    <p>{alert.device}</p>
                  </div>

                </div>

                <span
                  className={
                    `status-badge ${alert.status.toLowerCase()}`
                  }
                >
                  {alert.status}
                </span>

              </div>

              <p className="alert-message">
                {alert.message}
              </p>

              <div className="alert-metadata">

                <div>
                  <span>Detected At</span>

                  <strong>
                    {new Date(
                      alert.timestamp
                    ).toLocaleString("en-GB")}
                  </strong>
                </div>

                <div>
                  <span>Peak Acceleration</span>

                  <strong>
                    {alert.acceleration === null
                      ? "Not applicable"
                      : `${alert.acceleration.toFixed(2)} g`}
                  </strong>
                </div>

                <div>
                  <span>Alert ID</span>

                  <strong className="alert-id">
                    {alert.id}
                  </strong>
                </div>

                {alert.updatedAt && (
                  <div>
                    <span>Last Updated</span>

                    <strong>
                      {new Date(
                        alert.updatedAt
                      ).toLocaleString("en-GB")}
                    </strong>
                  </div>
                )}

              </div>

              {(alert.status === "Active" ||
                alert.status === "Acknowledged") && (

                <div className="alert-actions">

                  {alert.status === "Active" && (
                    <button
                      className="monitor-button warning"
                      onClick={() =>
                        changeStatus(
                          alert.id,
                          "Acknowledged"
                        )
                      }
                    >
                      <Clock size={15} />
                      Acknowledge
                    </button>
                  )}

                  <button
                    className="monitor-button primary"
                    onClick={() =>
                      changeStatus(
                        alert.id,
                        "Resolved"
                      )
                    }
                  >
                    <CheckCircle size={15} />
                    Resolve
                  </button>

                  <button
                    className="monitor-button secondary"
                    onClick={() =>
                      changeStatus(
                        alert.id,
                        "Cancelled"
                      )
                    }
                  >
                    <XCircle size={15} />
                    Cancel Alert
                  </button>

                </div>
              )}

            </article>
          ))}

          {displayedAlerts.length === 0 && (
            <div className="empty-state">
              <BellRing size={34} />

              <h3>No emergency alerts found</h3>

              <p>
                No records match the selected status.
              </p>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}