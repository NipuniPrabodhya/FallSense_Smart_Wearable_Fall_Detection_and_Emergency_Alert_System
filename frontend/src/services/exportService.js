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