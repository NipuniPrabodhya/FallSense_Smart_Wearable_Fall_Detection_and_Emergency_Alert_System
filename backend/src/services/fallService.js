import Device from "../models/Device.js";
import FallEvent from "../models/FallEvent.js";

const STATUSES = [
  "Active",
  "Acknowledged",
  "Resolved",
  "Cancelled",
];

function createError(message, statusCode) {
  return Object.assign(new Error(message), {
    statusCode,
  });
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

export async function createFallEvent(input) {
  const { eventId, deviceId, source } = input;

  if (
    typeof eventId !== "string" ||
    !/^[A-Za-z0-9_-]{3,100}$/.test(eventId)
  ) {
    throw createError("Invalid event ID.", 400);
  }

  if (
    typeof deviceId !== "string" ||
    !/^[A-Za-z0-9_-]{3,64}$/.test(deviceId)
  ) {
    throw createError("Invalid device ID.", 400);
  }

  const deviceExists = await Device.exists({
    deviceId,
  });

  if (!deviceExists) {
    throw createError("Device not found.", 404);
  }

  if (!["simulation", "device"].includes(source)) {
    throw createError("Invalid event source.", 400);
  }

  const status = input.status ?? "Active";

  if (!["Active", "Cancelled"].includes(status)) {
    throw createError("Invalid initial event status.", 400);
  }

  const peakAcceleration = validateNumber(
    input.peakAcceleration,
    "Peak acceleration",
    0,
    14
  );

  const orientationChange = validateNumber(
    input.orientationChange,
    "Orientation change",
    0,
    180
  );

  const inactivityDuration = validateNumber(
    input.inactivityDuration,
    "Inactivity duration",
    0,
    300
  );

  const minimumAcceleration =
    input.minimumAcceleration == null
      ? null
      : validateNumber(
          input.minimumAcceleration,
          "Minimum acceleration",
          0,
          peakAcceleration
        );

  await FallEvent.init();

  try {
    return await FallEvent.create({
      eventId,
      deviceId,
      peakAcceleration,
      orientationChange,
      inactivityDuration,
      minimumAcceleration,
      source,
      status,
      timestamp: new Date(),
    });
  } catch (error) {
    if (error.code === 11000) {
      throw createError(
        "Fall event ID already exists.",
        409
      );
    }

    throw error;
  }
}

export async function getFallEvents(query = {}) {
  const filters = {};

  if (query.deviceId) {
    if (
      typeof query.deviceId !== "string" ||
      !/^[A-Za-z0-9_-]{3,64}$/.test(query.deviceId)
    ) {
      throw createError("Invalid device ID.", 400);
    }

    filters.deviceId = query.deviceId;
  }

  if (query.status) {
    if (!STATUSES.includes(query.status)) {
      throw createError("Invalid fall event status.", 400);
    }

    filters.status = query.status;
  }

  if (query.source) {
    if (!["simulation", "device"].includes(query.source)) {
      throw createError("Invalid event source.", 400);
    }

    filters.source = query.source;
  }

  const page = Number(query.page ?? 1);
  const limit = Number(query.limit ?? 20);

  if (
    !Number.isInteger(page) ||
    page < 1 ||
    page > 10000 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 100
  ) {
    throw createError(
      "Invalid pagination parameters.",
      400
    );
  }

  const [events, total] = await Promise.all([
    FallEvent.find(filters)
      .sort({ timestamp: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),

    FallEvent.countDocuments(filters),
  ]);

  return {
    events,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function getFallEventById(eventId) {
  const event = await FallEvent.findOne({
    eventId,
  }).lean();

  if (!event) {
    throw createError("Fall event not found.", 404);
  }

  return event;
}