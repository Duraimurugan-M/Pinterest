import { validationResult } from "express-validator";
import { IS_PRODUCTION } from "../constants/env.js";
import { ApiError } from "../utils/ApiError.js";

export const validateRequest = (req, _res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  throw new ApiError(422, "Validation failed", result.array());
};

export const notFound = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.originalUrl}`));
};

export const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || 500;
  const message = IS_PRODUCTION && statusCode === 500 ? "Something went wrong" : err.message;

  const payload = {
    success: false,
    message,
  };

  if (!IS_PRODUCTION) {
    payload.stack = err.stack;
    payload.details = err.details || err.errors || null;
  } else if (err.isOperational && err.details) {
    payload.details = err.details;
  }

  res.status(statusCode).json(payload);
};
