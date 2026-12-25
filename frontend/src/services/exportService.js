function escapeCSV(value) {
  let text = String(value ?? "");

  // Prevent spreadsheet formula injection.
  if (
    typeof value === "string" &&
    /^[\s]*[=+\-@]/.test(text)
  ) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

export function exportFallHistory(records) {
  const headers = [
    "Event ID",
    "Device",
    "Date",
    "Time",
    "Acceleration (g)",
    "Orientation (degrees)",
    "Inactivity (seconds)",
    "Status",
    "Source",
  ];

  const rows = records.map((record) => [
    record.id,
    record.device,
    record.date,
    record.time,
    record.acceleration,
    record.orientation,
    record.inactivity,
    record.status,
    record.source,
  ]);

  const csvContent = [headers, ...rows]
    .map((row) => row.map(escapeCSV).join(","))
    .join("\r\n");

  const blob = new Blob(
    ["\uFEFF", csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  const date = new Date()
    .toISOString()
    .split("T")[0];

  link.href = url;
  link.download = `FallSense_Fall_History_${date}.csv`;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function exportAnalytics(data) {
  const rows = [
    ["Source", data.source],
    ["Timezone", data.timezone],
    ["Period (days)", data.period],
    [],
    ["Metric", "Value"],
    ...Object.entries(data.summary),
    [],
    ["Date", "Events"],
    ...data.dailyTrends.map((entry) => [entry.date, entry.count]),
    [],
    ["Status", "Count"],
    ...data.statusDistribution.map((entry) => [entry.status, entry.count]),
    [],
    ["Impact bucket lower bound (g)", "Count"],
    ...data.impactDistribution.map((entry) => [entry.range, entry.count]),
  ];

  const content = rows.map((row) => row.map(escapeCSV).join(",")).join("\r\n");
  const blob = new Blob(["\uFEFF", content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `FallSense_Analytics_${data.period}_days.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
