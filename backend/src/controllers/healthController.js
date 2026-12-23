import env from "../config/env.js";
import { successResponse } from "../utils/apiResponse.js";

export function getHealthStatus(req, res) {
  const healthData = {
    service: "FallSense API",
    status: "running",
    version: "0.2.0",
    environment: env.NODE_ENV,
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
  };

  return successResponse(
    res,
    "FallSense API is running",
    healthData
  );
}