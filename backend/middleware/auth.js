import { COOKIE_NAME } from "../constants/env.js";
import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { verifyToken } from "../utils/jwt.js";

export const protect = asyncHandler(async (req, _res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new ApiError(401, "Authentication required");

  const decoded = verifyToken(token);
  const user = await User.findById(decoded.id).select("-password");
  if (!user) throw new ApiError(401, "Session is no longer valid");

  req.user = user;
  next();
});
