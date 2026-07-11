/** @format */

const mongoose = require("mongoose");
const productSchema = new mongoose.Schema(
	{
		name: { type: String, required: true },
		price: { type: Number, required: true },
		category: { type: String, required: true },
		image: { type: String, required: true },
		description: { type: String },
		shortDescription: { type: String },
		inStock: { type: Boolean, default: true },
		rating: { type: Number, default: 5, min: 0, max: 5 },
		reviews: { type: Number, default: 0 },
		isFeatured: { type: Boolean, default: false },
		isNew: { type: Boolean, default: false },
	},
	{ timestamps: true },
);
module.exports = mongoose.model("Product", productSchema);
