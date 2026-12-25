import { useEffect, useState } from "react";

import {
  Activity,
  BellRing,
  Contact,
  Monitor,
  Save,
  RotateCcw,
  CheckCircle,
  AlertTriangle,
  Radio,
} from "lucide-react";

import {
  defaultSettings,
  validateSettings,
} from "../services/settingsService";

import { settingsApi, DEVICE_ID } from "../services/api";

const detectionFields = [
  {
    key: "impactThreshold",
    label: "Impact Threshold",
    description: "Acceleration required to identify an impact.",
    unit: "g",
    min: 1.5,
    max: 5,
    step: 0.1,
  },
  {
    key: "freeFallThreshold",
    label: "Free-fall Threshold",
    description: "Low acceleration indication during a fall.",
    unit: "g",
    min: 0.1,
    max: 0.9,
    step: 0.1,
  },
  {
    key: "orientationThreshold",
    label: "Orientation Threshold",
    description: "Required change in body orientation.",
    unit: "°",
    min: 20,
    max: 90,
    step: 5,
  },
  {
    key: "inactivityDuration",
    label: "Inactivity Duration",
    description: "Post-impact movement observation period.",
    unit: "seconds",
    min: 1,
    max: 15,
    step: 1,
  },
  {
    key: "cancellationTimeout",
    label: "Cancellation Countdown",
    description: "Time allowed to cancel a suspected fall alert.",
    unit: "seconds",
    min: 5,
    max: 60,
    step: 5,
  },
];

const notificationFields = [
  {
    key: "buzzerEnabled",
    label: "Local Buzzer Alert",
    description: "Enable audible emergency warnings.",
  },
  {
    key: "ledEnabled",
    label: "LED Indication",
    description: "Enable visual emergency warnings.",
  },
  {
    key: "telegramEnabled",
    label: "Telegram Notifications",
    description: "Enable future remote emergency notifications.",
  },
];

export default function Settings() {
  const [settings, setSettings] = useState(null);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [busy, setBusy] = useState(false);
  const [loadKey, setLoadKey] = useState(0);

  useEffect(() => {
    let active = true;

    settingsApi.get(DEVICE_ID)
      .then((data) => {
        if (active) {
          setSettings(Object.fromEntries(
            Object.keys(defaultSettings).map((key) => [key, data[key] ?? defaultSettings[key]])
          ));
          setMessage(null);
        }
      })
      .catch((error) => {
        if (active) setMessage({ type: "error", text: error.message });
      });

    return () => { active = false; };
  }, [loadKey]);

  function updateSetting(key, value) {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
    }));

    setMessage(null);
  }

  async function handleSave(event) {
    event.preventDefault();

    const validationErrors = validateSettings(settings);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setMessage({
        type: "error",
        text: Object.values(validationErrors).join(" "),
      });

      return;
    }

    setBusy(true);

    try {
      const saved = await settingsApi.update(DEVICE_ID, settings);
      setSettings(Object.fromEntries(
        Object.keys(defaultSettings).map((key) => [key, saved[key] ?? settings[key]])
      ));
      setMessage({ type: "success", text: "Settings saved to the backend. Hardware synchronization is pending." });
    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setBusy(false);
    }
  }

  function restoreDefaults() {
    setSettings({ ...defaultSettings });
    setErrors({});
    setMessage({
      type: "success",
      text: "Default values staged. Click Save Settings to persist them.",
    });
  }

  if (!settings) {
    return (
      <section className="page-container">
        <div className="page-heading"><h2>System Settings</h2></div>
        <p role="status">{message?.text || "Loading device settings..."}</p>
        <button className="monitor-button secondary" onClick={() => setLoadKey((key) => key + 1)}>
          Retry
        </button>
      </section>
    );
  }

  return (
    <section className="page-container">

      <div className="page-heading">
        <h2>System Settings</h2>
        <p>
          Manage fall detection parameters,
          notifications and emergency contacts.
        </p>
      </div>

      <div className="simulation-notice">
        <Radio size={18} />
        Configuration for {DEVICE_ID} is stored in the backend.
        Wearable synchronization and external alerts are not yet implemented.
      </div>

      <form
        className="settings-form"
        onSubmit={handleSave}
        noValidate
      >

        <fieldset disabled={busy} className="settings-fieldset">

        {/* Fall detection configuration */}

        <div className="dashboard-panel">

          <div className="settings-panel-heading">
            <div className="settings-panel-icon">
              <Activity size={23} />
            </div>

            <div>
              <h3>Fall Detection Configuration</h3>
              <p>Configure detection thresholds.</p>
            </div>
          </div>

          <div className="settings-grid">

            {detectionFields.map((field) => (
              <div
                className="setting-field"
                key={field.key}
              >
                <label htmlFor={field.key}>
                  {field.label}
                </label>

                <div className="setting-input-group">

                  <input
                    id={field.key}
                    type="number"
                    min={field.min}
                    max={field.max}
                    step={field.step}
                    value={
                      Number.isFinite(settings[field.key])
                        ? settings[field.key]
                        : ""
                    }
                    onChange={(event) =>
                      updateSetting(
                        field.key,
                        event.target.valueAsNumber
                      )
                    }
                  />

                  <span>{field.unit}</span>

                </div>

                <small>{field.description}</small>

                {errors[field.key] && (
                  <span className="setting-error">
                    {errors[field.key]}
                  </span>
                )}
              </div>
            ))}

          </div>

        </div>

        {/* Notification preferences */}

        <div className="dashboard-panel">

          <div className="settings-panel-heading">

            <div className="settings-panel-icon">
              <BellRing size={23} />
            </div>

            <div>
              <h3>Notification Preferences</h3>
              <p>Manage planned emergency alert channels.</p>
            </div>

          </div>

          {notificationFields.map((field) => (
            <div
              className="setting-toggle-row"
              key={field.key}
            >

              <div>
                <label htmlFor={field.key}>
                  {field.label}
                </label>

                <p>{field.description}</p>
              </div>

              <label className="toggle-switch">

                <input
                  id={field.key}
                  type="checkbox"
                  checked={settings[field.key]}
                  onChange={(event) =>
                    updateSetting(
                      field.key,
                      event.target.checked
                    )
                  }
                />

                <span className="toggle-slider" />

              </label>

            </div>
          ))}

        </div>

        {/* Emergency contact */}

        <div className="dashboard-panel">

          <div className="settings-panel-heading">

            <div className="settings-panel-icon">
              <Contact size={23} />
            </div>

            <div>
              <h3>Emergency Contact</h3>

              <p>
                Configure contact information
                for future emergency response.
              </p>
            </div>

          </div>

          <div className="settings-grid">

            <div className="setting-field">

              <label htmlFor="contactName">
                Contact Name
              </label>

              <input
                id="contactName"
                type="text"
                placeholder="Enter contact name"
                value={settings.contactName}
                onChange={(event) =>
                  updateSetting(
                    "contactName",
                    event.target.value
                  )
                }
              />

              {errors.contactName && (
                <span className="setting-error">
                  {errors.contactName}
                </span>
              )}

            </div>

            <div className="setting-field">

              <label htmlFor="contactPhone">
                Contact Number
              </label>

              <input
                id="contactPhone"
                type="tel"
                placeholder="+94 XX XXX XXXX"
                value={settings.contactPhone}
                onChange={(event) =>
                  updateSetting(
                    "contactPhone",
                    event.target.value
                  )
                }
              />

              {errors.contactPhone && (
                <span className="setting-error">
                  {errors.contactPhone}
                </span>
              )}

            </div>

          </div>

        </div>

        {/* Dashboard preferences */}

        <div className="dashboard-panel">

          <div className="settings-panel-heading">

            <div className="settings-panel-icon">
              <Monitor size={23} />
            </div>

            <div>
              <h3>Dashboard Preferences</h3>
              <p>Configure the planned monitoring interval.</p>
            </div>

          </div>

          <div className="setting-field">

            <label htmlFor="dashboardInterval">
              Dashboard Update Interval
            </label>

            <select
              id="dashboardInterval"
              value={settings.dashboardInterval}
              onChange={(event) =>
                updateSetting(
                  "dashboardInterval",
                  Number(event.target.value)
                )
              }
            >
              <option value={500}>500 milliseconds</option>
              <option value={1000}>1 second</option>
              <option value={2000}>2 seconds</option>
              <option value={5000}>5 seconds</option>
            </select>

            <small>
              Controls future dashboard data refresh settings.
            </small>

          </div>

        </div>

        {/* Save notification */}

        {message && (
          <div
            className={`settings-message ${message.type}`}
            role="status"
          >
            {message.type === "success"
              ? <CheckCircle size={20} />
              : <AlertTriangle size={20} />}

            {message.text}
          </div>
        )}

        {/* Action buttons */}

        <div className="settings-actions">

          <button
            type="button"
            className="monitor-button secondary"
            onClick={restoreDefaults}
          >
            <RotateCcw size={17} />
            Restore Defaults
          </button>

          <button
            type="submit"
            className="monitor-button primary"
          >
            <Save size={17} />
            Save Settings
          </button>

        </div>

        </fieldset>
      </form>

    </section>
  );
}