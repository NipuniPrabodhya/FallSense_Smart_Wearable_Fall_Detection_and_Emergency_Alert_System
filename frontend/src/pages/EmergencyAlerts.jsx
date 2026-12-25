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

import { alertApi, fallApi, DATA_SOURCE, DEVICE_ID } from "../services/api";
import { SOCKET_EVENTS } from "../services/socket";
import { loadRecords } from "../services/dataAdapters";
import { getAlertStatistics } from "../services/alertService";
import useResource from "../hooks/useResource";
import ResourceNotice from "../components/ResourceNotice";

const events = [
  SOCKET_EVENTS.FALL_DETECTED,
  SOCKET_EVENTS.ALERT_CREATED,
  SOCKET_EVENTS.ALERT_UPDATED,
];

const loadAlerts = () => loadRecords(alertApi.getAll, "alerts");

export default function EmergencyAlerts() {
  const resource = useResource(loadAlerts, { events, interval: 10000 });
  const alerts = resource.data?.records || [];
  const [filter, setFilter] = useState("All");
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState("");

  const statistics = getAlertStatistics(alerts);
  const displayedAlerts = alerts.filter(
    (alert) => filter === "All" || alert.status === filter
  );

  async function simulateAlert(type) {
    if (DATA_SOURCE !== "simulation" || busy) return;

    setBusy(true);
    setActionError("");

    try {
      const eventId = `SIM-${crypto.randomUUID()}`;

      if (type === "Manual SOS") {
        await alertApi.createSimulation({ eventId, deviceId: DEVICE_ID });
      } else {
        await fallApi.createSimulation({
          eventId,
          deviceId: DEVICE_ID,
          peakAcceleration: 3.85,
          orientationChange: 55,
          inactivityDuration: 5,
          minimumAcceleration: 0.4,
        });
      }

      setFilter("All");
      resource.refresh();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusy(false);
    }
  }

  async function changeStatus(id, status) {
    const alert = alerts.find((record) => record.id === id);
    if (!alert || busy) return;

    setBusy(true);
    setActionError("");

    try {
      await alertApi.updateStatus(alert.kind, alert.eventId, status);
      resource.refresh();
    } catch (error) {
      setActionError(error.message);
    } finally {
      setBusy(false);
    }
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
            disabled={busy || DATA_SOURCE !== "simulation"}
            onClick={() =>
              simulateAlert("Manual SOS")
            }
          >
            <Siren size={17} />
            Simulate SOS
          </button>

          <button
            className="monitor-button warning"
            disabled={busy || DATA_SOURCE !== "simulation"}
            onClick={() =>
              simulateAlert("Potential Fall")
            }
          >
            <Activity size={17} />
            Simulate Fall
          </button>

          <button
            className="monitor-button secondary"
            onClick={resource.refresh}
          >
            <RotateCcw size={16} />
            Refresh
          </button>

        </div>
      </div>

      {/* Simulation notice */}

      <div className="simulation-notice">
        <Radio size={18} />

        Event source: {DATA_SOURCE}. Alerts are stored in the backend.
        External notifications are not implemented.
      </div>

      <ResourceNotice resource={resource} />
      {actionError && <p role="alert" className="filter-error">{actionError}</p>}
      {resource.data?.limited && <p>Showing the latest 1,000 records; counts apply to loaded records.</p>}

      {/* Alert statistics */}

      <div className="stats-grid">

        <StatCard
          title="Active Alerts"
          value={resource.data ? statistics.active : "—"}
          description="Requires attention"
          icon={<BellRing size={22} />}
          color="red"
        />

        <StatCard
          title="Acknowledged"
          value={resource.data ? statistics.acknowledged : "—"}
          description="Alerts under review"
          icon={<Clock size={22} />}
          color="amber"
        />

        <StatCard
          title="Resolved"
          value={resource.data ? statistics.resolved : "—"}
          description="Handled emergency events"
          icon={<CheckCircle size={22} />}
          color="teal"
        />

        <StatCard
          title="Cancelled"
          value={resource.data ? statistics.cancelled : "—"}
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
              {statistics.active} active {DATA_SOURCE === "simulation" ? "simulated" : "recorded"}{" "}
              {statistics.active === 1
                ? "alert"
                : "alerts"}
            </strong>

            <p>
              Review the recorded events below. External notifications are not sent.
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

                    <p>{alert.deviceId}</p>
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
                Source: {alert.source} · {alert.type === "Manual SOS" ? "Manual request" : "Potential fall record"}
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
                    {alert.acceleration == null
                      ? "Not applicable"
                      : `${alert.acceleration.toFixed(2)} g`}
                  </strong>
                </div>

                <div>
                  <span>Alert ID</span>

                  <strong className="alert-id">
                    {alert.eventId}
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
                    disabled={busy}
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
                    disabled={busy}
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
                    disabled={busy}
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