/** @format */

const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
const { protect, admin } = require("../middleware/auth");

// @route   GET /api/products
// @desc    Get all products
// @access  Public
router.get("/", async (req, res) => {
	try {
		const products = await Product.find({}).sort({ createdAt: -1 });
		res.json(products);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get("/:id", async (req, res) => {
	try {
		const product = await Product.findById(req.params.id);
		if (!product) {
			return res.status(404).json({ error: "Product not found" });
		}
		res.json(product);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   POST /api/products
// @desc    Create product
// @access  Private/Admin
router.post("/", protect, admin, async (req, res) => {
	try {
		const product = new Product(req.body);
		const createdProduct = await product.save();
		res.status(201).json(createdProduct);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private/Admin
router.put("/:id", protect, admin, async (req, res) => {
	try {
		const product = await Product.findById(req.params.id);
		if (!product) {
			return res.status(404).json({ error: "Product not found" });
		}

		Object.assign(product, req.body);
		const updatedProduct = await product.save();
		res.json(updatedProduct);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   DELETE /api/products/:id
// @desc    Delete product
// @access  Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
	try {
		const product = await Product.findById(req.params.id);
		if (!product) {
			return res.status(404).json({ error: "Product not found" });
		}
		await product.deleteOne();
		res.json({ message: "Product removed" });
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

module.exports = router;
