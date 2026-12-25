import {
  createFallEvent,
  getFallEvents,
  getFallEventById,
} from "../services/fallService.js";

import {
  successResponse,
} from "../utils/apiResponse.js";

import {
  emitRealtimeEvent,
} from "../sockets/socketServer.js";

import {
  SOCKET_EVENTS,
} from "../sockets/socketEvents.js";


export async function receiveFallEvent(req, res, next) {
  try {
    const event = await createFallEvent(
      req.body ?? {}
    );

    emitRealtimeEvent(
      SOCKET_EVENTS.FALL_DETECTED,
      event
    );

    return successResponse(
      res,
      "Fall event recorded successfully.",
      event,
      201
    );
  } catch (error) {
    next(error);
  }
}


export async function listFallEvents(req, res, next) {
  try {
    const result = await getFallEvents(req.query);

    return successResponse(
      res,
      "Fall events retrieved successfully.",
      result
    );
  } catch (error) {
    next(error);
  }
}


export async function getFallEvent(req, res, next) {
  try {
    const event = await getFallEventById(
      req.params.id
    );

    return successResponse(
      res,
      "Fall event retrieved successfully.",
      event
    );
  } catch (error) {
    next(error);
  }
}