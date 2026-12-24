import Device from "../models/Device.js";

const HEARTBEAT_TIMEOUT = 15000;

function createError(message, statusCode) {
  return Object.assign(new Error(message), {
    statusCode,
  });
}

function validateText(value, field, maxLength) {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.trim().length > maxLength
  ) {
    throw createError(`Invalid ${field}.`, 400);
  }

  return value.trim();
}

function formatDevice(device) {
  const data = device.toObject
    ? device.toObject()
    : device;

  const online =
    data.lastSeen !== null &&
    Date.now() - new Date(data.lastSeen).getTime()
      <= HEARTBEAT_TIMEOUT;

  return {
    ...data,
    status: online ? "Online" : "Offline",
  };
}

export async function registerDevice(input) {
  const deviceId = validateText(
    input.deviceId,
    "device ID",
    64
  );

  if (!/^[A-Za-z0-9_-]{3,64}$/.test(deviceId)) {
    throw createError("Invalid device ID format.", 400);
  }

  const name = validateText(
    input.name,
    "device name",
    100
  );

  const firmwareVersion = validateText(
    input.firmwareVersion,
    "firmware version",
    32
  );

  // Ensure the unique device ID index is ready.
  await Device.init();

  try {
    const device = await Device.create({
      deviceId,
      name,
      firmwareVersion,
    });

    return formatDevice(device);
  } catch (error) {
    if (error.code === 11000) {
      throw createError(
        "Device ID already registered.",
        409
      );
    }

    throw error;
  }
}

export async function getAllDevices() {
  const devices = await Device.find()
    .sort({ createdAt: -1 })
    .lean();

  return devices.map(formatDevice);
}

export async function getDeviceById(deviceId) {
  const device = await Device.findOne({
    deviceId,
  });

  if (!device) {
    throw createError("Device not found.", 404);
  }

  return formatDevice(device);
}

export async function updateDevice(deviceId, input) {
  const name = validateText(
    input.name,
    "device name",
    100
  );

  const device = await Device.findOneAndUpdate(
    { deviceId },
    { $set: { name } },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );

  if (!device) {
    throw createError("Device not found.", 404);
  }

  return formatDevice(device);
}

export async function recordHeartbeat(deviceId, input) {
  const updates = {
    lastSeen: new Date(),
  };

  if (input.batteryLevel !== undefined) {
    const battery = input.batteryLevel;

    if (
      battery !== null &&
      (
        typeof battery !== "number" ||
        !Number.isFinite(battery) ||
        battery < 0 ||
        battery > 100
      )
    ) {
      throw createError(
        "Battery level must be between 0 and 100.",
        400
      );
    }

    updates.batteryLevel = battery;
  }

  if (input.firmwareVersion !== undefined) {
    updates.firmwareVersion = validateText(
      input.firmwareVersion,
      "firmware version",
      32
    );
  }

  const device = await Device.findOneAndUpdate(
    { deviceId },
    { $set: updates },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );

  if (!device) {
    throw createError("Device not found.", 404);
  }

  return formatDevice(device);
}