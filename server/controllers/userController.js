import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import User from "../models/userModel.js";
import Follow from "../models/followModel.js";
import { sendVerificationEmail } from "../utils/sendEmail.js";

export const googleLogin = async (req, res) => {
  const { email, name, googleId, picture } = req.body;

  try {
    let user = await User.findOne({ where: { email } });

    if (user) {
      // User exists with this email — link Google account
      if (!user.googleId) {
        user.googleId = googleId;
        user.picture = picture || user.picture;
        user.isVerified = true; // Google email is verified
        user.verificationToken = null;
        await user.save();
      }
    } else {
      // Brand new Google user — create account (no password)
      user = await User.create({
        name,
        email,
        googleId,
        picture,
        isVerified: true,
      });
    }

    const token = jwt.sign(
      { email: user.email, id: user.id, name: user.name },
      "test",
      { expiresIn: "1h" },
    );

    res.status(200).json({ result: user, token });
  } catch (error) {
    console.log("Google login error:", error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const signin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const existingUser = await User.findOne({ where: { email } });

    if (!existingUser)
      return res.status(404).json({ message: "User doesn't exist" });

    const isPasswordCorrect = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordCorrect)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      {
        email: existingUser.email,
        id: existingUser.id,
        name: existingUser.name,
      },
      "test",
      { expiresIn: "1h" },
    );

    res.status(200).json({ result: existingUser, token });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const signup = async (req, res) => {
  const { name, email, password, confirmPassword } = req.body;

  try {
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    if (password !== confirmPassword)
      return res.status(400).json({ message: "Passwords don't match" });

    const hashedPassword = await bcrypt.hash(password, 12);

    const verificationToken = crypto.randomBytes(32).toString("hex");

    const result = await User.create({
      name,
      email,
      password: hashedPassword,
      verificationToken,
    });

    // Send verification email
    try {
      await sendVerificationEmail(email, verificationToken);
    } catch (emailError) {
      console.log("Failed to send verification email:", emailError.message);
    }

    const token = jwt.sign(
      { email: result.email, id: result.id, name: result.name },
      "test",
      { expiresIn: "1h" },
    );

    res.status(200).json({ result, token });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const verifyEmail = async (req, res) => {
  const { token } = req.params;

  try {
    const user = await User.findOne({ where: { verificationToken: token } });

    if (!user)
      return res
        .status(400)
        .json({ message: "Invalid or expired verification link" });

    user.isVerified = true;
    user.verificationToken = null;
    await user.save();

    res.status(200).json({ message: "Email verified successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const resendVerification = async (req, res) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthenticated" });

  try {
    const user = await User.findByPk(req.userId);

    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isVerified)
      return res.status(400).json({ message: "Email already verified" });

    const verificationToken = crypto.randomBytes(32).toString("hex");
    user.verificationToken = verificationToken;
    await user.save();

    await sendVerificationEmail(user.email, verificationToken);

    res.status(200).json({ message: "Verification email sent!" });
  } catch (error) {
    res.status(500).json({ message: "Failed to send verification email" });
  }
};

export const getVerificationStatus = async (req, res) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthenticated" });

  try {
    const user = await User.findByPk(req.userId, {
      attributes: ["isVerified"],
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({ isVerified: user.isVerified });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};

export const followUser = async (req, res) => {
  const { id } = req.params;

  if (!req.userId) return res.status(401).json({ message: "Unauthenticated" });
  if (String(req.userId) === String(id))
    return res.status(400).json({ message: "Cannot follow yourself" });

  try {
    const existing = await Follow.findOne({
      where: { followerId: req.userId, followingId: id },
    });

    if (existing) {
      await existing.destroy();
      return res.status(200).json({ followed: false, followingId: Number(id) });
    }

    await Follow.create({ followerId: req.userId, followingId: id });
    res.status(200).json({ followed: true, followingId: Number(id) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFollowing = async (req, res) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthenticated" });

  try {
    const follows = await Follow.findAll({
      where: { followerId: req.userId },
    });
    const followingIds = follows.map((f) => f.followingId);
    res.status(200).json(followingIds);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getLinkedAccounts = async (req, res) => {
  if (!req.userId) return res.status(401).json({ message: "Unauthenticated" });

  try {
    const user = await User.findByPk(req.userId, {
      attributes: [
        "id",
        "email",
        "googleId",
        "picture",
        "isVerified",
        "password",
      ],
    });

    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      google: {
        linked: !!user.googleId,
        email: user.googleId ? user.email : null,
        picture: user.picture,
      },
      manual: {
        linked: !!user.password,
        email: user.password ? user.email : null,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
};
