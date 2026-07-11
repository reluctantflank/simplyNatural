/** @format */

// backend/seedAdmin.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt"); // ✅ Added bcrypt
const User = require("./models/User");
require("dotenv").config();

async function seedAdmin() {
	try {
		await mongoose.connect(process.env.MONGO_URI);
		console.log("✅ MongoDB Connected");

		const adminEmail = "admin@simplynatural.com";

		// Delete existing
		await User.deleteOne({ email: adminEmail });
		console.log("🗑️ Cleared existing admin");

		// ✅ Hash password
		const salt = await bcrypt.genSalt(10);
		const hashedPassword = await bcrypt.hash("admin123", salt);

		// Create admin
		const admin = new User({
			name: "Admin User",
			email: adminEmail,
			password: hashedPassword,
			role: "admin",
			phone: "+1234567890",
		});

		await admin.save();

		console.log("✅ ADMIN CREATED!");
		console.log("📧 Email:", adminEmail);
		console.log("🔑 Password: admin123");
		console.log("👑 Role: admin");
	} catch (error) {
		console.error("❌ ERROR:", error.message);
	} finally {
		mongoose.connection.close();
		console.log("🔌 Disconnected");
	}
}

seedAdmin();
