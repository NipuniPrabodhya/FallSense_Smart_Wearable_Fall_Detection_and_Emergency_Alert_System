export const TIME_ZONE = "Asia/Colombo";

export function localDate(timestamp) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(timestamp));

  const get = (type) => parts.find((part) => part.type === type)?.value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function localTime(timestamp) {
  return new Date(timestamp).toLocaleTimeString("en-GB", {
    timeZone: TIME_ZONE,
  });
}

export function formatMetric(value, digits, unit = "") {
  return Number.isFinite(value)
    ? `${value.toFixed(digits)}${unit ? " " + unit : ""}`
    : "—";
}

export function adaptMotion(reading) {
  return {
    ...reading,
    time: localTime(reading.timestamp),
    acceleration:
      reading.accelerationMagnitude ??
      ([reading.ax, reading.ay, reading.az].every(Number.isFinite)
        ? Math.hypot(reading.ax, reading.ay, reading.az)
        : null),
  };
}

export function adaptFall(event) {
  return {
    id: event.eventId,
    device: event.deviceId,
    date: localDate(event.timestamp),
    time: localTime(event.timestamp),
    acceleration: event.peakAcceleration,
    orientation: event.orientationChange,
    inactivity: event.inactivityDuration,
    status: event.status,
    source: event.source,
  };
}

// Keep the current prototype's client-side filters responsive.
export async function loadRecords(getPage, key, maxPages = 10) {
  const records = [];
  let page = 1;
  let totalPages;

  do {
    const response = await getPage({ page, limit: 100 });

    if (!Array.isArray(response?.[key])) {
      throw new Error("Unexpected response from the backend.");
    }

    records.push(...response[key]);
    totalPages = response.pagination?.totalPages || 1;
    page++;
  } while (page <= totalPages && page <= maxPages);

  return {
    records,
    limited: totalPages > maxPages,
  };
}
