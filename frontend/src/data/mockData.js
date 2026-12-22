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