/** @format */

// backend/routes/auth.js - NO MIDDLEWARE NEEDED
const express = require("express");
const {
	registerUser,
	loginUser,
	getUserProfile,
	updateUserProfile,
} = require("../controllers/authController");
const protect = require("../middleware/auth");

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Profile routes (add middleware later if needed)
router.route("/profile").get(protect, getUserProfile).put(protect, updateUserProfile);

module.exports = router;
