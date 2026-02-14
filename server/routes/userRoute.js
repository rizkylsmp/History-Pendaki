import express from "express";

import { signin, signup, followUser, getFollowing } from "../controllers/userController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signin", signin);
router.post("/signup", signup);
router.patch("/:id/follow", auth, followUser);
router.get("/following", auth, getFollowing);

export default router;
