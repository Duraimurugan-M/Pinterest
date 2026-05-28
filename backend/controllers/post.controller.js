import Post from "../models/Post.js";
import User from "../models/User.js";
import { deleteImage, uploadImage } from "../services/cloudinary.service.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const parseTags = (tags) => {
  if (!tags) return [];
  const input = Array.isArray(tags) ? tags.join(",") : tags;
  return input
    .replaceAll("#", " ")
    .split(/[,\s]+/)
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);
};

const populatePost = (query) =>
  query
    .populate("createdBy", "username avatar bio")
    .populate("comments.createdBy", "username avatar");

export const getPosts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Math.min(Number(req.query.limit || 18), 40);
  const skip = (page - 1) * limit;
  const category = req.query.category;
  const tag = req.query.tag?.trim().toLowerCase();
  const createdBy = req.query.createdBy;
  const savedBy = req.query.savedBy;
  const exclude = req.query.exclude;

  const filter = category && category !== "All" ? { category } : {};
  if (tag) filter.tags = tag;
  if (createdBy) filter.createdBy = createdBy;
  if (exclude) filter._id = { $ne: exclude };
  if (savedBy) {
    const user = await User.findById(savedBy).select("savedPosts").lean();
    filter._id = { ...(filter._id || {}), $in: user?.savedPosts || [] };
  }

  const [posts, total] = await Promise.all([
    populatePost(Post.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean()),
    Post.countDocuments(filter),
  ]);

  res.json({
    success: true,
    posts,
    pagination: { page, limit, total, hasMore: skip + posts.length < total },
  });
});

export const searchPosts = asyncHandler(async (req, res) => {
  const page = Number(req.query.page || 1);
  const limit = Math.min(Number(req.query.limit || 18), 40);
  const skip = (page - 1) * limit;
  const q = req.query.q?.trim();
  const category = req.query.category;
  const tag = req.query.tag?.trim().toLowerCase();

  const filter = {};
  if (q) filter.$text = { $search: q };
  if (category && category !== "All") filter.category = category;
  if (tag) filter.tags = tag;

  const sort = q ? { score: { $meta: "textScore" } } : { createdAt: -1 };
  const projection = q ? { score: { $meta: "textScore" } } : {};

  const [posts, total] = await Promise.all([
    populatePost(Post.find(filter, projection).sort(sort).skip(skip).limit(limit).lean()),
    Post.countDocuments(filter),
  ]);

  res.json({ success: true, posts, pagination: { page, limit, total, hasMore: skip + posts.length < total } });
});

export const getPostById = asyncHandler(async (req, res) => {
  const post = await populatePost(Post.findById(req.params.id).lean());
  if (!post) throw new ApiError(404, "Post not found");
  res.json({ success: true, post });
});

export const createPost = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, "Image is required");

  const uploaded = await uploadImage(req.file, req);
  const post = await Post.create({
    image: {
      url: uploaded.secure_url,
      publicId: uploaded.public_id,
      width: uploaded.width,
      height: uploaded.height,
    },
    title: req.body.title,
    description: req.body.description,
    category: req.body.category,
    tags: parseTags(req.body.tags),
    createdBy: req.user._id,
  });

  const hydrated = await populatePost(Post.findById(post._id).lean());
  res.status(201).json({ success: true, post: hydrated });
});

export const updatePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");
  if (post.createdBy.toString() !== req.user._id.toString()) throw new ApiError(403, "You can only edit your posts");

  ["title", "description", "category"].forEach((field) => {
    if (req.body[field] !== undefined) post[field] = req.body[field];
  });
  if (req.body.tags !== undefined) post.tags = parseTags(req.body.tags);

  await post.save();
  const hydrated = await populatePost(Post.findById(post._id).lean());
  res.json({ success: true, post: hydrated });
});

export const deletePost = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");
  if (post.createdBy.toString() !== req.user._id.toString()) throw new ApiError(403, "You can only delete your posts");

  await deleteImage(post.image.publicId);
  await post.deleteOne();
  res.json({ success: true, message: "Post deleted" });
});

export const toggleLike = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  const liked = post.likes.some((id) => id.toString() === req.user._id.toString());
  post.likes = liked ? post.likes.filter((id) => id.toString() !== req.user._id.toString()) : [...post.likes, req.user._id];

  await Promise.all([
    post.save(),
    User.findByIdAndUpdate(req.user._id, liked ? { $pull: { likedPosts: post._id } } : { $addToSet: { likedPosts: post._id } }),
  ]);

  res.json({ success: true, liked: !liked, likesCount: post.likes.length });
});

export const toggleSave = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id).lean();
  if (!post) throw new ApiError(404, "Post not found");

  const saved = req.user.savedPosts.some((id) => id.toString() === req.params.id);
  const user = await User.findByIdAndUpdate(
    req.user._id,
    saved ? { $pull: { savedPosts: req.params.id } } : { $addToSet: { savedPosts: req.params.id } },
    { new: true }
  ).select("-password");

  res.json({ success: true, saved: !saved, user });
});

export const addComment = asyncHandler(async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) throw new ApiError(404, "Post not found");

  post.comments.push({ text: req.body.text, createdBy: req.user._id });
  await post.save();

  const hydrated = await populatePost(Post.findById(post._id).lean());
  res.status(201).json({ success: true, post: hydrated });
});
