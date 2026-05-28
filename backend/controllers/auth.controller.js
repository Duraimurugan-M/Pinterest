import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { COOKIE_NAME } from "../constants/env.js";
import { clearAuthCookie, setAuthCookie } from "../utils/cookie.js";
import { signToken, verifyToken } from "../utils/jwt.js";

const sendSession = (res, user, statusCode = 200) => {
  const token = signToken({ id: user._id });
  setAuthCookie(res, token);
  res.status(statusCode).json({ success: true, user: user.toSafeJSON ? user.toSafeJSON() : user });
};

export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const existingUser = await User.findOne({ $or: [{ email }, { username }] }).lean();
  if (existingUser) throw new ApiError(409, "Username or email already exists");

  const user = await User.create({ username, email, password });
  sendSession(res, user, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    throw new ApiError(401, "Invalid email or password");
  }

  sendSession(res, user);
});

export const logout = asyncHandler(async (_req, res) => {
  clearAuthCookie(res);
  res.json({ success: true, message: "Logged out" });
});

export const me = asyncHandler(async (req, res) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) return res.json({ success: true, user: null });

  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id).select("-password");
    return res.json({ success: true, user: user || null });
  } catch (_error) {
    clearAuthCookie(res);
    return res.json({ success: true, user: null });
  }
});
