import {
  emitRealtimeEvent,
} from "../sockets/socketServer.js";

import {
  SOCKET_EVENTS,
} from "../sockets/socketEvents.js";

import {
  getDeviceSettings,
  updateDeviceSettings,
  resetDeviceSettings,
} from "../services/settingsService.js";

import {
  successResponse,
} from "../utils/apiResponse.js";

export async function getSettings(req, res, next) {
  try {
    const settings = await getDeviceSettings(
      req.params.id
    );

    return successResponse(
      res,
      "Device settings retrieved successfully.",
      settings
    );
  } catch (error) {
    next(error);
  }
}

export async function saveSettings(req, res, next) {
  try {
    const settings = await updateDeviceSettings(
      req.params.id,
      req.body ?? {}
    );
   emitRealtimeEvent(
  SOCKET_EVENTS.SETTINGS_UPDATED,
  {
    deviceId: req.params.id,
  }
);
    return successResponse(
      res,
      "Device settings saved successfully.",
      settings
    );

  } catch (error) {
    next(error);
  }
}

export async function resetSettings(req, res, next) {
  try {
    const settings = await resetDeviceSettings(
      req.params.id
    );
  emitRealtimeEvent(
  SOCKET_EVENTS.SETTINGS_UPDATED,
  {
    deviceId: req.params.id,
  }
);
    return successResponse(
      res,
      "Default settings restored successfully.",
      settings
    );
  
  } catch (error) {
    next(error);
  }
}