/** @format */

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect, admin } = require("../middleware/auth");

// @route   GET /api/users
// @desc    Get all users
// @access  Private/Admin
router.get("/", protect, admin, async (req, res) => {
	try {
		const users = await User.find({}).select("-password");
		res.json(users);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private/Admin
router.get("/:id", protect, admin, async (req, res) => {
	try {
		const user = await User.findById(req.params.id).select("-password");
		
		if (user) {
			res.json(user);
		} else {
			res.status(404).json({ error: "User not found" });
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		
		if (user) {
			await user.deleteOne();
			res.json({ message: "User removed" });
		} else {
			res.status(404).json({ error: "User not found" });
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   PUT /api/users/:id
// @desc    Update user (admin can change role)
// @access  Private/Admin
router.put("/:id", protect, admin, async (req, res) => {
	try {
		const user = await User.findById(req.params.id);
		
		if (user) {
			user.name = req.body.name || user.name;
			user.email = req.body.email || user.email;
			user.role = req.body.role || user.role;
			
			const updatedUser = await user.save();
			res.json({
				_id: updatedUser._id,
				name: updatedUser.name,
				email: updatedUser.email,
				role: updatedUser.role,
			});
		} else {
			res.status(404).json({ error: "User not found" });
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

module.exports = router;
