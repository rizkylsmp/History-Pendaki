import { Op } from "sequelize";
import Post from "../models/postModel.js";
import Follow from "../models/followModel.js";

export const getPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({ order: [["createdAt", "DESC"]] });
    res.status(200).json(posts);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const getFollowingPosts = async (req, res) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthenticated" });

  try {
    const follows = await Follow.findAll({
      where: { followerId: req.userId },
    });
    const followingIds = follows.map((f) => String(f.followingId));

    const posts = await Post.findAll({
      where: { creator: { [Op.in]: followingIds } },
      order: [["createdAt", "DESC"]],
    });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyPosts = async (req, res) => {
  try {
    const posts = await Post.findAll({
      where: { creator: String(req.userId) },
      order: [["createdAt", "DESC"]],
    });
    res.status(200).json(posts);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const getPost = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).json({ message: "Post not found" });
    res.status(200).json(post);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

export const createPost = async (req, res) => {
  const { title, message, mountain, hikingDate, selectedFile, tags } = req.body;

  try {
    const newPost = await Post.create({
      title,
      message,
      mountain,
      hikingDate: hikingDate || null,
      selectedFile,
      creator: String(req.userId),
      creatorName: req.userName || "Unknown",
      creatorPicture: req.userPicture || null,
      tags,
    });

    res.status(201).json(newPost);
  } catch (error) {
    console.error("Create post error:", error);
    res.status(409).json({ message: error.message });
  }
};

export const updatePost = async (req, res) => {
  const { id } = req.params;
  const { title, message, mountain, hikingDate, selectedFile, tags } = req.body;

  try {
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).send(`No post with id: ${id}`);

    await post.update({ title, message, mountain, hikingDate: hikingDate || null, selectedFile, tags });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePost = async (req, res) => {
  const { id } = req.params;

  try {
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).send(`No post with id: ${id}`);

    await post.destroy();
    res.json({ message: "Post deleted successfully." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const likePost = async (req, res) => {
  const { id } = req.params;

  if (!req.userId) return res.json({ message: "Unauthenticated" });

  try {
    const post = await Post.findByPk(id);
    if (!post) return res.status(404).send(`No post with id: ${id}`);

    const likes = [...(post.likes || [])];
    const index = likes.findIndex((uid) => uid === String(req.userId));

    if (index === -1) {
      likes.push(String(req.userId));
    } else {
      likes.splice(index, 1);
    }

    await post.update({ likes });
    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
