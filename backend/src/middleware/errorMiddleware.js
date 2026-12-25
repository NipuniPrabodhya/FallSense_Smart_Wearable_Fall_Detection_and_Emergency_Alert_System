import {
  errorResponse,
} from "../utils/apiResponse.js";

export function notFound(req, res) {
  return errorResponse(
    res,
    "Requested API endpoint not found",
    404
  );
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const candidate = err.statusCode || err.status;

  const statusCode =
    Number.isInteger(candidate) &&
    candidate >= 400 &&
    candidate <= 599
      ? candidate
      : 500;

  console.error("[ERROR]", err.message);

  const message =
    statusCode >= 500
      ? "Internal server error"
      : err.message || "Request failed";

  return errorResponse(
    res,
    message,
    statusCode
  );
}