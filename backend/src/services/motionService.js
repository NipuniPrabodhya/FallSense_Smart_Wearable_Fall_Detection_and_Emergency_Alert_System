import Device from "../models/Device.js";
import MotionReading from "../models/MotionReading.js";

import {
  processMotionData,
} from "../utils/motionUtils.js";

function createError(message, statusCode) {
  return Object.assign(new Error(message), {
    statusCode,
  });
}

async function verifyDevice(deviceId) {
  if (
    typeof deviceId !== "string" ||
    !/^[A-Za-z0-9_-]{3,64}$/.test(deviceId)
  ) {
    throw createError("Invalid device ID.", 400);
  }

  const exists = await Device.exists({ deviceId });

  if (!exists) {
    throw createError("Device not found.", 404);
  }
}

function validateNumber(value, field, min, max) {
  if (
    typeof value !== "number" ||
    !Number.isFinite(value) ||
    value < min ||
    value > max
  ) {
    throw createError(
      `${field} must be between ${min} and ${max}.`,
      400
    );
  }

  return value;
}

export async function createMotionReading(input) {
  const deviceId = input.deviceId;

  await verifyDevice(deviceId);

  const motionData = {
    ax: validateNumber(input.ax, "ax", -8, 8),
    ay: validateNumber(input.ay, "ay", -8, 8),
    az: validateNumber(input.az, "az", -8, 8),

    gx: validateNumber(input.gx, "gx", -500, 500),
    gy: validateNumber(input.gy, "gy", -500, 500),
    gz: validateNumber(input.gz, "gz", -500, 500),
  };

  const temperature =
    input.temperature == null
      ? null
      : validateNumber(
          input.temperature,
          "temperature",
          -40,
          85
        );

  const processedData =
    processMotionData(motionData);

  await MotionReading.init();

  const reading = await MotionReading.create({
    deviceId,
    ...motionData,
    ...processedData,
    temperature,
    timestamp: new Date(),
  });

  return reading;
}

export async function getLatestMotionReading(deviceId) {
  await verifyDevice(deviceId);

  return MotionReading.findOne({ deviceId })
    .sort({ timestamp: -1, _id: -1 })
    .lean();
}

export async function getMotionHistory(
  deviceId,
  limit = 30
) {
  await verifyDevice(deviceId);

  const count = Number(limit);

  if (
    !Number.isInteger(count) ||
    count < 1 ||
    count > 300
  ) {
    throw createError(
      "Limit must be an integer between 1 and 300.",
      400
    );
  }

  const readings = await MotionReading
    .find({ deviceId })
    .sort({ timestamp: -1, _id: -1 })
    .limit(count)
    .lean();

  // Return readings in chronological order
  return readings.reverse();
}