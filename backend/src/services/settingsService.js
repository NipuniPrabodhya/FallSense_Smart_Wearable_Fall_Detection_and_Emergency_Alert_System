import Device from "../models/Device.js";
import Setting from "../models/Setting.js";

import {
  defaultSettings,
} from "../config/defaultSettings.js";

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

  const exists = await Device.exists({
    deviceId,
  });

  if (!exists) {
    throw createError("Device not found.", 404);
  }
}

function validateSettings(input) {
  const settings = {};

  const ranges = {
    impactThreshold: [1.5, 5],
    freeFallThreshold: [0.1, 0.9],
    orientationThreshold: [20, 90],
    inactivityDuration: [1, 15],
    cancellationTimeout: [5, 60],
  };

  const integerFields = [
    "orientationThreshold",
    "inactivityDuration",
    "cancellationTimeout",
  ];

  for (const [key, range] of Object.entries(ranges)) {
    const [min, max] = range;
    const value = input[key];

    if (
      typeof value !== "number" ||
      !Number.isFinite(value) ||
      value < min ||
      value > max
    ) {
      throw createError(
        `${key} must be between ${min} and ${max}.`,
        400
      );
    }

    if (
      integerFields.includes(key) &&
      !Number.isInteger(value)
    ) {
      throw createError(
        `${key} must be an integer.`,
        400
      );
    }

    settings[key] = value;
  }

  const booleanFields = [
    "buzzerEnabled",
    "ledEnabled",
    "telegramEnabled",
  ];

  for (const key of booleanFields) {
    if (typeof input[key] !== "boolean") {
      throw createError(
        `${key} must be a boolean.`,
        400
      );
    }

    settings[key] = input[key];
  }

  // Keep at least one local warning channel enabled.
  if (!settings.buzzerEnabled && !settings.ledEnabled) {
    throw createError(
      "At least one local alert channel must remain enabled.",
      400
    );
  }

  if (
    typeof input.contactName !== "string" ||
    input.contactName.trim().length > 100
  ) {
    throw createError(
      "Invalid emergency contact name.",
      400
    );
  }

  if (typeof input.contactPhone !== "string") {
    throw createError(
      "Invalid emergency contact number.",
      400
    );
  }

  const contactName = input.contactName.trim();

  const contactPhone = input.contactPhone
    .trim()
    .replace(/[\s-]/g, "");

  if (
    contactPhone &&
    !/^\+?[0-9]{7,15}$/.test(contactPhone)
  ) {
    throw createError(
      "Invalid emergency contact number.",
      400
    );
  }

  if (contactPhone && !contactName) {
    throw createError(
      "Emergency contact name is required.",
      400
    );
  }

  settings.contactName = contactName;
  settings.contactPhone = contactPhone;

  if (
    ![500, 1000, 2000, 5000].includes(
      input.dashboardInterval
    )
  ) {
    throw createError(
      "Invalid dashboard update interval.",
      400
    );
  }

  settings.dashboardInterval =
    input.dashboardInterval;

  return settings;
}

export async function getDeviceSettings(deviceId) {
  await verifyDevice(deviceId);

  const settings = await Setting.findOne({
    deviceId,
  }).lean();

  if (!settings) {
    return {
      deviceId,
      ...defaultSettings,
      persisted: false,
    };
  }

  return {
    ...settings,
    persisted: true,
  };
}

export async function updateDeviceSettings(
  deviceId,
  input
) {
  await verifyDevice(deviceId);

  const validatedSettings =
    validateSettings(input);

  await Setting.init();

  try {
    const settings = await Setting.findOneAndUpdate(
      { deviceId },

      {
        $set: validatedSettings,

        $setOnInsert: {
          deviceId,
        },
      },

      {
        upsert: true,
        returnDocument: "after",
        runValidators: true,
      }
    );

    return {
      ...settings.toObject(),
      persisted: true,
    };
  } catch (error) {
    if (error.code === 11000) {
      throw createError(
        "Concurrent settings update. Please retry.",
        409
      );
    }

    throw error;
  }
}

export async function resetDeviceSettings(deviceId) {
  return updateDeviceSettings(
    deviceId,
    { ...defaultSettings }
  );
}