import { Router } from "express";
import {
  addComment,
  createPost,
  deletePost,
  getPostById,
  getPosts,
  searchPosts,
  toggleLike,
  toggleSave,
  updatePost,
} from "../controllers/post.controller.js";
import { protect } from "../middleware/auth.js";
import { validateRequest } from "../middleware/errorHandler.js";
import { upload } from "../middleware/upload.js";
import {
  commentValidator,
  createPostValidator,
  idParamValidator,
  listPostsValidator,
  updatePostValidator,
} from "../validators/post.validators.js";

const router = Router();

router.get("/", listPostsValidator, validateRequest, getPosts);
router.get("/search", listPostsValidator, validateRequest, searchPosts);
router.get("/:id", idParamValidator, validateRequest, getPostById);
router.post("/", protect, upload.single("image"), createPostValidator, validateRequest, createPost);
router.patch("/:id", protect, updatePostValidator, validateRequest, updatePost);
router.delete("/:id", protect, idParamValidator, validateRequest, deletePost);
router.patch("/:id/like", protect, idParamValidator, validateRequest, toggleLike);
router.patch("/:id/save", protect, idParamValidator, validateRequest, toggleSave);
router.post("/:id/comment", protect, commentValidator, validateRequest, addComment);

export default router;
