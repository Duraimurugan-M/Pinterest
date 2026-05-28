import Post from "../models/Post.js";
import User from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const populatePost = (query) => query.populate("createdBy", "username avatar bio");

export const updateMe = asyncHandler(async (req, res) => {
  const updates = {};
  ["username", "bio", "avatar"].forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  if (updates.username) {
    const existing = await User.findOne({ username: updates.username, _id: { $ne: req.user._id } }).lean();
    if (existing) throw new ApiError(409, "Username is already taken");
  }

  const user = await User.findByIdAndUpdate(req.user._id, updates, {
    new: true,
    runValidators: true,
  }).select("-password");

  res.json({ success: true, user });
});

export const getMyLibrary = asyncHandler(async (req, res) => {
  const [uploadedPosts, user] = await Promise.all([
    populatePost(Post.find({ createdBy: req.user._id }).sort({ createdAt: -1 }).limit(60).lean()),
    User.findById(req.user._id).select("savedPosts likedPosts").lean(),
  ]);

  const savedPosts = await populatePost(
    Post.find({ _id: { $in: user.savedPosts || [] } }).sort({ createdAt: -1 }).limit(60).lean()
  );

  res.json({
    success: true,
    uploadedPosts,
    savedPosts,
    stats: {
      uploaded: uploadedPosts.length,
      saved: savedPosts.length,
      liked: user.likedPosts?.length || 0,
    },
  });
});
