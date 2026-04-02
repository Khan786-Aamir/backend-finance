import express from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Only logged in users
router.get("/profile", protect, (req, res) => {
  res.json({ message: "Profile accessed", user: req.user });
});

// Only admin
router.get("/admin", protect, authorize("admin"), (req, res) => {
  res.json({ message: "Admin access granted" });
});

export default router;