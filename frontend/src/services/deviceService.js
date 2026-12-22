export function getDeviceStatistics(devices) {
  const total = devices.length;

  const online = devices.filter(
    (device) => device.status === "Online"
  ).length;

  const offline = devices.filter(
    (device) => device.status === "Offline"
  ).length;

  const averageBattery = total
    ? Math.round(
        devices.reduce(
          (sum, device) => sum + device.battery,
          0
        ) / total
      )
    : 0;

  return {
    total,
    online,
    offline,
    averageBattery,
  };
}

export function toggleDeviceConnection(devices, id) {
  return devices.map((device) =>
    device.id === id
      ? {
          ...device,
          status:
            device.status === "Online"
              ? "Offline"
              : "Online",
        }
      : device
  );
}

export function getBatteryStatus(level) {
  if (level <= 20) {
    return {
      label: "Low Battery",
      color: "red",
    };
  }

  if (level <= 50) {
    return {
      label: "Moderate",
      color: "amber",
    };
  }

  return {
    label: "Normal",
    color: "teal",
  };
}

export function getDeviceDiagnostics(device) {
  const online = device.status === "Online";

  return [
    {
      name: "MPU6050 Accelerometer",
      status: online ? "Simulated OK" : "Unavailable",
    },
    {
      name: "MPU6050 Gyroscope",
      status: online ? "Simulated OK" : "Unavailable",
    },
    {
      name: "Wi-Fi Communication",
      status: online ? "Simulated OK" : "Unavailable",
    },
    {
      name: "Battery Monitoring",
      status: "Pending",
    },
    {
      name: "Buzzer and LED",
      status: "Pending",
    },
    {
      name: "Emergency Buttons",
      status: "Pending",
    },
  ];
}