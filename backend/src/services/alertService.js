import Device from "../models/Device.js";
import FallEvent from "../models/FallEvent.js";
import EmergencyAlert from "../models/EmergencyAlert.js";

const STATUSES = [
  "Active",
  "Acknowledged",
  "Resolved",
  "Cancelled",
];

const ALLOWED_TRANSITIONS = {
  Active: ["Acknowledged", "Resolved", "Cancelled"],
  Acknowledged: ["Resolved", "Cancelled"],
  Resolved: [],
  Cancelled: [],
};

function createError(message, statusCode) {
  return Object.assign(new Error(message), {
    statusCode,
  });
}

function formatAlert(record, kind) {
  return {
    id: `${kind}:${record.eventId}`,
    eventId: record.eventId,
    deviceId: record.deviceId,
    kind,

    type:
      kind === "fall"
        ? "Potential Fall"
        : "Manual SOS",

    acceleration:
      kind === "fall"
        ? record.peakAcceleration
        : null,

    source: record.source,
    status: record.status,
    timestamp: record.timestamp,
    updatedAt: record.updatedAt,
  };
}

export async function createSOSAlert(input) {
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

  if (!["simulation", "device"].includes(source)) {
    throw createError("Invalid alert source.", 400);
  }

  const deviceExists = await Device.exists({
    deviceId,
  });

  if (!deviceExists) {
    throw createError("Device not found.", 404);
  }

  await EmergencyAlert.init();

  try {
    const alert = await EmergencyAlert.create({
      eventId,
      deviceId,
      source,
      type: "Manual SOS",
      status: "Active",
      timestamp: new Date(),
    });

    return formatAlert(alert, "sos");
  } catch (error) {
    if (error.code === 11000) {
      throw createError(
        "SOS event ID already exists.",
        409
      );
    }

    throw error;
  }
}

export async function getEmergencyAlerts(query = {}) {
  const filters = {};

  if (query.status) {
    if (!STATUSES.includes(query.status)) {
      throw createError("Invalid alert status.", 400);
    }

    filters.status = query.status;
  }

  if (query.source) {
    if (!["simulation", "device"].includes(query.source)) {
      throw createError("Invalid alert source.", 400);
    }

    filters.source = query.source;
  }

  if (query.deviceId) {
    if (
      typeof query.deviceId !== "string" ||
      !/^[A-Za-z0-9_-]{3,64}$/.test(query.deviceId)
    ) {
      throw createError("Invalid device ID.", 400);
    }

    filters.deviceId = query.deviceId;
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

  const [result] = await FallEvent.aggregate([
    { $match: filters },

    {
      $addFields: {
        kind: "fall",
      },
    },

    {
      $unionWith: {
        coll: EmergencyAlert.collection.name,
        pipeline: [
          { $match: filters },
          {
            $addFields: {
              kind: "sos",
            },
          },
        ],
      },
    },

    {
      $facet: {
        records: [
          {
            $sort: {
              timestamp: -1,
              _id: -1,
            },
          },
          {
            $skip: (page - 1) * limit,
          },
          {
            $limit: limit,
          },
        ],

        metadata: [
          {
            $count: "total",
          },
        ],
      },
    },
  ]);

  const total =
    result?.metadata?.[0]?.total ?? 0;

  const alerts = (result?.records ?? []).map(
    (record) => formatAlert(record, record.kind)
  );

  return {
    alerts,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
}

export async function updateAlertStatus(
  kind,
  eventId,
  nextStatus
) {
  if (!["fall", "sos"].includes(kind)) {
    throw createError("Invalid alert type.", 400);
  }

  if (!STATUSES.includes(nextStatus)) {
    throw createError("Invalid alert status.", 400);
  }

  const Model =
    kind === "fall"
      ? FallEvent
      : EmergencyAlert;

  const validPreviousStatuses =
    Object.entries(ALLOWED_TRANSITIONS)
      .filter(([, allowed]) =>
        allowed.includes(nextStatus)
      )
      .map(([current]) => current);

  // Validate and update atomically.
  const updated = await Model.findOneAndUpdate(
    {
      eventId,
      status: {
        $in: validPreviousStatuses,
      },
    },
    {
      $set: {
        status: nextStatus,
      },
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  );

  if (!updated) {
    const exists = await Model.exists({
      eventId,
    });

    if (!exists) {
      throw createError("Alert not found.", 404);
    }

    throw createError(
      "Invalid alert status transition.",
      409
    );
  }

  return formatAlert(updated, kind);
}