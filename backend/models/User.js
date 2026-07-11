/** @format */

// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
	{
		name: { type: String, required: true, trim: true },
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		password: { type: String, required: true, minlength: 6, select: false },
		role: { type: String, enum: ["user", "admin"], default: "user" },
		phone: String,
		address: {
			street: String,
			city: String,
			state: String,
			zipCode: String,
			country: String,
		},
	},
	{ timestamps: true },
);

// Password compare method
userSchema.methods.comparePassword = async function (candidatePassword) {
	const bcrypt = require("bcrypt");
	return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
