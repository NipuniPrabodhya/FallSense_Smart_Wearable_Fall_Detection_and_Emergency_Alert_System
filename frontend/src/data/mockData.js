export const deviceStatus = {
  id: "FallSense-001",
  name: "FallSense Wearable",
  status: "Online",
  battery: 84,
  acceleration: 1.02,
  firmware: "0.2.0",
};

export const dashboardStats = {
  connectedDevices: 1,
  fallEventsToday: 3,
  activeAlerts: 1,
  cancelledAlerts: 1,
  batteryLevel: 84,
};

export const accelerationData = [
  { time: "10:00", acceleration: 1.02, threshold: 2.5 },
  { time: "10:01", acceleration: 1.12, threshold: 2.5 },
  { time: "10:02", acceleration: 0.98, threshold: 2.5 },
  { time: "10:03", acceleration: 0.35, threshold: 2.5 },
  { time: "10:04", acceleration: 3.65, threshold: 2.5 },
  { time: "10:05", acceleration: 1.45, threshold: 2.5 },
  { time: "10:06", acceleration: 1.01, threshold: 2.5 },
  { time: "10:07", acceleration: 0.98, threshold: 2.5 },
];

export const weeklyFallData = [
  { day: "Mon", falls: 2, cancelled: 1 },
  { day: "Tue", falls: 1, cancelled: 0 },
  { day: "Wed", falls: 3, cancelled: 1 },
  { day: "Thu", falls: 0, cancelled: 0 },
  { day: "Fri", falls: 2, cancelled: 1 },
  { day: "Sat", falls: 1, cancelled: 0 },
  { day: "Sun", falls: 0, cancelled: 0 },
];

export const recentEvents = [
  {
    id: "EVT-001",
    device: "FallSense-001",
    type: "Potential Fall",
    time: "10:42 AM",
    acceleration: 3.65,
    status: "Active",
  },
  {
    id: "EVT-002",
    device: "FallSense-001",
    type: "Potential Fall",
    time: "09:15 AM",
    acceleration: 2.85,
    status: "Cancelled",
  },
  {
    id: "EVT-003",
    device: "FallSense-001",
    type: "Manual SOS",
    time: "08:30 AM",
    acceleration: null,
    status: "Resolved",
  },
];

export const fallHistoryData = [
  {
    id: "FALL-001",
    device: "FallSense-001",
    date: "2026-12-23",
    time: "10:42 AM",
    acceleration: 3.65,
    orientation: 78,
    inactivity: 8,
    status: "Active",
  },
  {
    id: "FALL-002",
    device: "FallSense-001",
    date: "2026-12-23",
    time: "09:15 AM",
    acceleration: 2.85,
    orientation: 48,
    inactivity: 5,
    status: "Cancelled",
  },
  {
    id: "FALL-003",
    device: "FallSense-001",
    date: "2026-12-22",
    time: "02:20 PM",
    acceleration: 4.12,
    orientation: 85,
    inactivity: 12,
    status: "Resolved",
  },
  {
    id: "FALL-004",
    device: "FallSense-001",
    date: "2026-12-22",
    time: "11:30 AM",
    acceleration: 3.25,
    orientation: 62,
    inactivity: 7,
    status: "Resolved",
  },
  {
    id: "FALL-005",
    device: "FallSense-001",
    date: "2026-12-21",
    time: "04:45 PM",
    acceleration: 2.72,
    orientation: 46,
    inactivity: 3,
    status: "Cancelled",
  },
  {
    id: "FALL-006",
    device: "FallSense-001",
    date: "2026-12-21",
    time: "08:15 AM",
    acceleration: 4.32,
    orientation: 82,
    inactivity: 15,
    status: "Resolved",
  },
  {
    id: "FALL-007",
    device: "FallSense-001",
    date: "2026-12-20",
    time: "01:25 PM",
    acceleration: 3.48,
    orientation: 67,
    inactivity: 9,
    status: "Resolved",
  },
  {
    id: "FALL-008",
    device: "FallSense-001",
    date: "2026-12-19",
    time: "10:10 AM",
    acceleration: 2.95,
    orientation: 51,
    inactivity: 4,
    status: "Cancelled",
  },
];

export const emergencyAlertsData = [
  {
    id: "ALT-001",
    device: "FallSense-001",
    type: "Potential Fall",
    timestamp: "2026-12-23T10:42:00+05:30",
    acceleration: 3.65,
    status: "Active",
    message: "Sudden impact and orientation change detected.",
  },
  {
    id: "ALT-002",
    device: "FallSense-001",
    type: "Manual SOS",
    timestamp: "2026-12-23T09:30:00+05:30",
    acceleration: null,
    status: "Acknowledged",
    message: "Manual emergency assistance requested.",
  },
  {
    id: "ALT-003",
    device: "FallSense-001",
    type: "Potential Fall",
    timestamp: "2026-12-22T14:20:00+05:30",
    acceleration: 4.12,
    status: "Resolved",
    message: "Fall alert reviewed and resolved.",
  },
  {
    id: "ALT-004",
    device: "FallSense-001",
    type: "Potential Fall",
    timestamp: "2026-12-21T16:45:00+05:30",
    acceleration: 2.72,
    status: "Cancelled",
    message: "Simulated false alarm cancelled.",
  },
];

export const devicesData = [
  {
    ...deviceStatus,
    microcontroller: "ESP32 DevKit V1",
    sensor: "MPU6050",
    communication: "Wi-Fi",
    samplingTarget: 100,
    dashboardInterval: 1000,
    location: "Wearable Prototype",
    dataSource: "Simulation",
  },
];