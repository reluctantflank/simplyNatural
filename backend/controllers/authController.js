/** @format */

// backend/controllers/authController.js - NO EXTERNAL DEPENDENCIES
const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

// INLINE TOKEN GENERATOR
const generateToken = (id) => {
	return jwt.sign(
		{ id },
		process.env.JWT_SECRET || "simplynatural_secret_2024",
		{
			expiresIn: "30d",
		},
	);
};

// REGISTER
const registerUser = async (req, res) => {
	try {
		const { name, email, password } = req.body;

		const userExists = await User.findOne({ email });
		if (userExists) {
			return res
				.status(400)
				.json({ success: false, error: "User already exists" });
		}

		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash(password, salt);

		const user = new User({ name, email, password: hashedPassword });
		const createdUser = await user.save();

		const token = generateToken(createdUser._id);

		res.status(201).json({
			success: true,
			token,
			user: {
				_id: createdUser._id,
				name: createdUser.name,
				email: createdUser.email,
				role: createdUser.role,
			},
		});
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
};

// LOGIN
const loginUser = async (req, res) => {
	try {
		const { email, password } = req.body;

		const user = await User.findOne({ email }).select("+password");

		if (user && (await user.comparePassword(password))) {
			const token = generateToken(user._id);
			res.json({
				success: true,
				token,
				user: {
					_id: user._id,
					name: user.name,
					email: user.email,
					role: user.role,
					phone: user.phone,
				},
			});
		} else {
			res.status(401).json({ success: false, error: "Invalid credentials" });
		}
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
};

// GET PROFILE
const getUserProfile = async (req, res) => {
	try {
		const user = await User.findById(req.user._id);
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

// UPDATE PROFILE
const updateUserProfile = async (req, res) => {
	try {
		const user = await User.findById(req.user._id);

		if (user) {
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
		} else {
			res.status(404).json({ success: false, error: "User not found" });
		}
	} catch (error) {
		res.status(500).json({ success: false, error: error.message });
	}
};

module.exports = { registerUser, loginUser, getUserProfile, updateUserProfile };
