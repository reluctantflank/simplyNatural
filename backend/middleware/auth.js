/** @format */

// backend/middleware/auth.js
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
	let token;

	if (
		req.headers.authorization &&
		req.headers.authorization.startsWith("Bearer")
	) {
		try {
			token = req.headers.authorization.split(" ")[1];
			const decoded = jwt.verify(
				token,
				process.env.JWT_SECRET || "simplynatural_secret_2024",
			);

			req.user = await User.findById(decoded.id).select("-password");
			next();
		} catch (error) {
			res
				.status(401)
				.json({ success: false, error: "Not authorized, token failed" });
		}
	}

	if (!token) {
		res.status(401).json({ success: false, error: "Not authorized, no token" });
	}
};
const admin = (req, res, next) => {
	if (req.user && req.user.role === "admin") {
		next();
	} else {
		res.status(403).json({ success: false, error: "Not authorized as admin" });
	}
};

module.exports = protect;
module.exports.protect = protect;
module.exports.admin = admin;
module.exports = protect;
