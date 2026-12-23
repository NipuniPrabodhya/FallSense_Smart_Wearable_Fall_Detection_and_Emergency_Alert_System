import env from "../config/env.js";

import {
  getDatabaseStatus,
} from "../config/database.js";

import {
  successResponse,
  errorResponse,
} from "../utils/apiResponse.js";

export function getHealthStatus(req, res) {
  const databaseStatus = getDatabaseStatus();

  if (databaseStatus !== "Connected") {
    return errorResponse(
      res,
      "Database connection unavailable",
      503
    );
  }

  const healthData = {
    service: "FallSense API",
    status: "running",
    version: "0.3.0",
    environment: env.NODE_ENV,

    database: {
      name: env.MONGODB_DB_NAME,
      status: databaseStatus,
    },

    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
  };

  return successResponse(
    res,
    "FallSense API is running",
    healthData
  );
}