export function filterEventsByPeriod(records, days) {
  if (!records.length) return [];

  const latestDate = records
    .map((record) => record.date)
    .sort()
    .at(-1);

  const endDate = new Date(`${latestDate}T00:00:00Z`);
  const startDate = new Date(endDate);

  startDate.setUTCDate(
    startDate.getUTCDate() - (days - 1)
  );

  const start = startDate.toISOString().split("T")[0];

  return records.filter(
    (record) =>
      record.date >= start &&
      record.date <= latestDate
  );
}

export function calculateAnalytics(records) {
  const total = records.length;

  const resolved = records.filter(
    (record) => record.status === "Resolved"
  ).length;

  const cancelled = records.filter(
    (record) => record.status === "Cancelled"
  ).length;

  const active = records.filter(
    (record) => record.status === "Active"
  ).length;

  const averageImpact = total
    ? records.reduce(
        (sum, record) => sum + record.acceleration,
        0
      ) / total
    : 0;

  const highestImpact = total
    ? Math.max(...records.map((record) => record.acceleration))
    : 0;

  const averageInactivity = total
    ? records.reduce(
        (sum, record) => sum + record.inactivity,
        0
      ) / total
    : 0;

  return {
    total,
    resolved,
    cancelled,
    active,
    averageImpact,
    highestImpact,
    averageInactivity,
    resolutionRate: total
      ? Math.round((resolved / total) * 100)
      : 0,
  };
}

export function getDailyTrends(records) {
  const grouped = {};

  records.forEach((record) => {
    if (!grouped[record.date]) {
      grouped[record.date] = {
        date: record.date,
        events: 0,
        resolved: 0,
        cancelled: 0,
        active: 0,
      };
    }

    grouped[record.date].events += 1;

    if (record.status === "Resolved") {
      grouped[record.date].resolved += 1;
    }

    if (record.status === "Cancelled") {
      grouped[record.date].cancelled += 1;
    }

    if (record.status === "Active") {
      grouped[record.date].active += 1;
    }
  });

  return Object.values(grouped).sort(
    (a, b) => a.date.localeCompare(b.date)
  );
}

export function getStatusDistribution(records) {
  const statistics = calculateAnalytics(records);

  return [
    {
      name: "Resolved",
      value: statistics.resolved,
      color: "#0d9488",
    },
    {
      name: "Cancelled",
      value: statistics.cancelled,
      color: "#94a3b8",
    },
    {
      name: "Active",
      value: statistics.active,
      color: "#dc2626",
    },
  ].filter((item) => item.value > 0);
}

export function getImpactAnalysis(records) {
  return [...records]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((record) => ({
      event: record.id,
      impact: record.acceleration,
      orientation: record.orientation,
      inactivity: record.inactivity,
      threshold: 2.5,
    }));
}

export function getImpactDistribution(records) {
  return [
    {
      range: "Below 3g",
      events: records.filter(
        (record) => record.acceleration < 3
      ).length,
    },
    {
      range: "3g - 4g",
      events: records.filter(
        (record) =>
          record.acceleration >= 3 &&
          record.acceleration < 4
      ).length,
    },
    {
      range: "4g - 5g",
      events: records.filter(
        (record) =>
          record.acceleration >= 4 &&
          record.acceleration < 5
      ).length,
    },
    {
      range: "5g and above",
      events: records.filter(
        (record) => record.acceleration >= 5
      ).length,
    },
  ];
}