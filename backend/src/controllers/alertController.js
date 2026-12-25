import {
  createSOSAlert,
  getEmergencyAlerts,
  updateAlertStatus,
} from "../services/alertService.js";

import {
  successResponse,
} from "../utils/apiResponse.js";

export async function receiveSOS(req, res, next) {
  try {
    const alert = await createSOSAlert(
      req.body ?? {}
    );
emitRealtimeEvent(
    SOCKET_EVENTS.ALERT_CREATED,
    data
);
    return successResponse(
      res,
      "SOS alert recorded successfully.",
      alert,
      201
    );
  } catch (error) {
    next(error);
  }
}

export async function listAlerts(req, res, next) {
  try {
    const result = await getEmergencyAlerts(
      req.query
    );

    return successResponse(
      res,
      "Emergency alerts retrieved successfully.",
      result
    );
  } catch (error) {
    next(error);
  }
}

export async function changeAlertStatus(req, res, next) {
  try {
    const alert = await updateAlertStatus(
      req.params.kind,
      req.params.id,
      req.body?.status
    );

    return successResponse(
      res,
      "Alert status updated successfully.",
      alert
    );
  } catch (error) {
    next(error);
  }
}