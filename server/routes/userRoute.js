import express from "express";

import {
  signin,
  signup,
  googleLogin,
  followUser,
  getFollowing,
  verifyEmail,
  resendVerification,
  getVerificationStatus,
  getLinkedAccounts,
} from "../controllers/userController.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signin", signin);
router.post("/signup", signup);
router.post("/google", googleLogin);
router.get("/verify/:token", verifyEmail);
router.post("/resend-verification", auth, resendVerification);
router.get("/verification-status", auth, getVerificationStatus);
router.get("/linked-accounts", auth, getLinkedAccounts);
router.patch("/:id/follow", auth, followUser);
router.get("/following", auth, getFollowing);

export default router;
