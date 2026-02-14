import express from "express";
import {
  getPosts,
  getFollowingPosts,
  getMyPosts,
  getPost,
  createPost,
  updatePost,
  likePost,
  deletePost,
} from "../controllers/postController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getPosts);
router.get("/following", auth, getFollowingPosts);
router.get("/mine", auth, getMyPosts);
router.post("/", auth, createPost);
router.get("/:id", auth, getPost);
router.patch("/:id", auth, updatePost);
router.delete("/:id", auth, deletePost);
router.patch("/:id/likePost", auth, likePost);

export default router;
