/** @format */

const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (id) => {
	return jwt.sign(
		{ id },
		process.env.JWT_SECRET || "simplynatural_secret_2024",
		{
			expiresIn: "30d",
		},
	);
};

const getUserProfile = async (req, res) => {
	try {
		const user = await User.findById(req.user._id);
		if (!user) {
			return res.status(404).json({ success: false, error: "User not found" });
		}

		res.json({
			success: true,
			user: {
				_id: user._id,
				name: user.name,
				email: user.email,
				role: user.role,
				phone: user.phone,
				address: user.address,
			},
		});
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
};

const updateUserProfile = async (req, res) => {
	try {
		const user = await User.findById(req.user._id);

		if (!user) {
			return res.status(404).json({ success: false, error: "User not found" });
		}

		user.name = req.body.name || user.name;
		user.email = req.body.email || user.email;
		user.phone = req.body.phone || user.phone;
		user.address = req.body.address || user.address;

		if (req.body.password) {
			const salt = await bcrypt.genSalt(10);
			user.password = await bcrypt.hash(req.body.password, salt);
		}

		const updatedUser = await user.save();
		const token = generateToken(updatedUser._id);

		res.json({
			success: true,
			token,
			user: {
				_id: updatedUser._id,
				name: updatedUser.name,
				email: updatedUser.email,
				role: updatedUser.role,
				phone: updatedUser.phone,
				address: updatedUser.address,
			},
		});
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
};

module.exports = { getUserProfile, updateUserProfile };
