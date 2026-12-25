import {
  createMotionReading,
  getLatestMotionReading,
  getMotionHistory,
} from "../services/motionService.js";

import {
  successResponse,
} from "../utils/apiResponse.js";

import {
  emitRealtimeEvent,
} from "../sockets/socketServer.js";

import {
  SOCKET_EVENTS,
} from "../sockets/socketEvents.js";


export async function receiveMotionData(req, res, next) {
  try {
    const reading = await createMotionReading(
      req.body ?? {}
    );

    emitRealtimeEvent(
      SOCKET_EVENTS.MOTION_UPDATE,
      reading
    );

    return successResponse(
      res,
      "Motion data recorded successfully.",
      reading,
      201
    );
  } catch (error) {
    next(error);
  }
}


export async function getLatestReading(req, res, next) {
  try {
    const reading = await getLatestMotionReading(
      req.params.id
    );

    return successResponse(
      res,
      "Latest motion reading retrieved.",
      reading
    );
  } catch (error) {
    next(error);
  }
}


export async function getHistory(req, res, next) {
  try {
    const readings = await getMotionHistory(
      req.params.id,
      req.query.limit ?? 30
    );

    return successResponse(
      res,
      "Motion history retrieved successfully.",
      readings
    );
  } catch (error) {
    next(error);
  }
}