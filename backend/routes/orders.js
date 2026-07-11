/** @format */

const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const { protect, admin } = require("../middleware/auth");

// @route   POST /api/orders
// @desc    Create new order
// @access  Private
router.post("/", protect, async (req, res) => {
	try {
		const {
			orderItems,
			shippingAddress,
			paymentMethod,
			itemsPrice,
			taxPrice,
			shippingPrice,
			totalPrice,
		} = req.body;

		if (orderItems && orderItems.length === 0) {
			return res.status(400).json({ error: "No order items" });
		}

		const order = new Order({
			user: req.user._id,
			orderItems,
			shippingAddress,
			paymentMethod,
			itemsPrice,
			taxPrice,
			shippingPrice,
			totalPrice,
		});

		const createdOrder = await order.save();
		res.status(201).json(createdOrder);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   GET /api/orders/myorders
// @desc    Get logged in user orders
// @access  Private
router.get("/myorders", protect, async (req, res) => {
	try {
		const orders = await Order.find({ user: req.user._id }).sort({
			createdAt: -1,
		});
		res.json(orders);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   GET /api/orders/:id
// @desc    Get order by ID
// @access  Private
router.get("/:id", protect, async (req, res) => {
	try {
		const order = await Order.findById(req.params.id).populate(
			"user",
			"name email"
		);

		if (order) {
			res.json(order);
		} else {
			res.status(404).json({ error: "Order not found" });
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   GET /api/orders
// @desc    Get all orders
// @access  Private/Admin
router.get("/", protect, admin, async (req, res) => {
	try {
		const orders = await Order.find({})
			.populate("user", "name email")
			.sort({ createdAt: -1 });
		res.json(orders);
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   PUT /api/orders/:id/status
// @desc    Update order status
// @access  Private/Admin
router.put("/:id/status", protect, admin, async (req, res) => {
	try {
		const order = await Order.findById(req.params.id);

		if (order) {
			order.orderStatus = req.body.orderStatus || order.orderStatus;
			
			if (req.body.orderStatus === "Delivered") {
				order.deliveredAt = Date.now();
			}

			const updatedOrder = await order.save();
			res.json(updatedOrder);
		} else {
			res.status(404).json({ error: "Order not found" });
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   PUT /api/orders/:id/payment
// @desc    Update order payment status
// @access  Private/Admin
router.put("/:id/payment", protect, admin, async (req, res) => {
	try {
		const order = await Order.findById(req.params.id);

		if (order) {
			order.paymentStatus = req.body.paymentStatus || order.paymentStatus;
			const updatedOrder = await order.save();
			res.json(updatedOrder);
		} else {
			res.status(404).json({ error: "Order not found" });
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

// @route   DELETE /api/orders/:id
// @desc    Delete order
// @access  Private/Admin
router.delete("/:id", protect, admin, async (req, res) => {
	try {
		const order = await Order.findById(req.params.id);

		if (order) {
			await order.deleteOne();
			res.json({ message: "Order removed" });
		} else {
			res.status(404).json({ error: "Order not found" });
		}
	} catch (error) {
		res.status(500).json({ error: error.message });
	}
});

module.exports = router;
