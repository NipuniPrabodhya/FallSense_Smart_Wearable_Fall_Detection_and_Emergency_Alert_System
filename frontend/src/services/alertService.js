const ALLOWED_TRANSITIONS = {
  Active: ["Acknowledged", "Resolved", "Cancelled"],
  Acknowledged: ["Resolved", "Cancelled"],
  Resolved: [],
  Cancelled: [],
};

export function createEmergencyAlert(type) {
  const isSOS = type === "Manual SOS";

  return {
    id: `ALT-${crypto.randomUUID()}`,
    device: "FallSense-001",
    type,
    timestamp: new Date().toISOString(),
    acceleration: isSOS ? null : 3.85,
    status: "Active",
    message: isSOS
      ? "Simulated manual emergency assistance requested."
      : "Simulated impact and orientation change detected.",
    updatedAt: null,
  };
}

export function updateAlertStatus(alerts, id, status) {
  return alerts.map((alert) => {
    if (alert.id !== id) {
      return alert;
    }

    const allowedStatuses =
      ALLOWED_TRANSITIONS[alert.status] || [];

    if (!allowedStatuses.includes(status)) {
      return alert;
    }

    return {
      ...alert,
      status,
      updatedAt: new Date().toISOString(),
    };
  });
}

export function getAlertStatistics(alerts) {
  return {
    total: alerts.length,
    active: alerts.filter(
      (alert) => alert.status === "Active"
    ).length,

    acknowledged: alerts.filter(
      (alert) => alert.status === "Acknowledged"
    ).length,

    resolved: alerts.filter(
      (alert) => alert.status === "Resolved"
    ).length,

    cancelled: alerts.filter(
      (alert) => alert.status === "Cancelled"
    ).length,
  };
}