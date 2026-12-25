import {
  registerDevice,
  getAllDevices,
  getDeviceById,
  updateDevice,
  recordHeartbeat,
} from "../services/deviceService.js";

import {
  successResponse,
} from "../utils/apiResponse.js";

import {
  emitRealtimeEvent,
} from "../sockets/socketServer.js";

import {
  SOCKET_EVENTS,
} from "../sockets/socketEvents.js";


export async function createDevice(req, res, next) {
  try {
    const device = await registerDevice(
      req.body ?? {}
    );

    emitRealtimeEvent(
      SOCKET_EVENTS.DEVICE_UPDATED,
      device
    );

    return successResponse(
      res,
      "Device registered successfully.",
      device,
      201
    );
  } catch (error) {
    next(error);
  }
}


export async function listDevices(req, res, next) {
  try {
    const devices = await getAllDevices();

    return successResponse(
      res,
      "Devices retrieved successfully.",
      devices
    );
  } catch (error) {
    next(error);
  }
}


export async function getDevice(req, res, next) {
  try {
    const device = await getDeviceById(
      req.params.id
    );

    return successResponse(
      res,
      "Device retrieved successfully.",
      device
    );
  } catch (error) {
    next(error);
  }
}


export async function modifyDevice(req, res, next) {
  try {
    const device = await updateDevice(
      req.params.id,
      req.body ?? {}
    );

    emitRealtimeEvent(
      SOCKET_EVENTS.DEVICE_UPDATED,
      device
    );

    return successResponse(
      res,
      "Device updated successfully.",
      device
    );
  } catch (error) {
    next(error);
  }
}


export async function receiveHeartbeat(req, res, next) {
  try {
    const device = await recordHeartbeat(
      req.params.id,
      req.body ?? {}
    );

    emitRealtimeEvent(
      SOCKET_EVENTS.DEVICE_HEARTBEAT,
      device
    );

    return successResponse(
      res,
      "Heartbeat received successfully.",
      device
    );
  } catch (error) {
    next(error);
  }
}