/** @format */

// Pages/admin/AdminOrders.jsx
/** @format */

import React, { useState, useEffect } from "react";
import axios from "axios";
import OrderStatusModal from "./OrderStatusModal";

const AdminOrders = () => {
	const [orders, setOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showStatusModal, setShowStatusModal] = useState(false);
	const [selectedOrder, setSelectedOrder] = useState(null);

	useEffect(() => {
		fetchOrders();
	}, []);

	const fetchOrders = async () => {
		try {
			const { data } = await axios.get("http://localhost:5000/api/orders");
			setOrders(data);
		} catch (err) {
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	const handleStatusUpdate = (orderId, status) => {
		setSelectedOrder({ id: orderId, status });
		setShowStatusModal(true);
	};

	const handleDelete = async (id) => {
		if (window.confirm("Are you sure you want to delete this order?")) {
			try {
				await axios.delete(`http://localhost:5000/api/orders/${id}`);
				fetchOrders();
			} catch (err) {
				console.error(err);
			}
		}
	};

	const getStatusBadge = (status) => {
		const map = {
			Processing: "badge-processing",
			Shipped: "badge-shipped",
			Delivered: "badge-delivered",
			Cancelled: "badge-cancelled",
		};
		return map[status] || "";
	};

	if (loading) {
		return <div className="admin-loading">Loading orders...</div>;
	}

	return (
		<div className="admin-content">
			<div className="admin-table-header">
				<h2>Orders ({orders.length})</h2>
			</div>

			<div className="admin-table-wrapper">
				<table className="admin-table">
					<thead>
						<tr>
							<th>Order ID</th>
							<th>Customer</th>
							<th>Total</th>
							<th>Payment</th>
							<th>Status</th>
							<th>Date</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{orders.map((order) => (
							<tr key={order._id}>
								<td>#{order._id.slice(-8)}</td>
								<td>{order.user?.name || "N/A"}</td>
								<td>${order.totalPrice.toFixed(2)}</td>
								<td>{order.paymentStatus}</td>
								<td>
									<span
										className={`badge ${getStatusBadge(order.orderStatus)}`}>
										{order.orderStatus}
									</span>
								</td>
								<td>{new Date(order.createdAt).toLocaleDateString()}</td>
								<td>
									<button
										className="btn btn-edit"
										onClick={() =>
											handleStatusUpdate(order._id, order.orderStatus)
										}>
										Update Status
									</button>
									<button
										className="btn btn-delete"
										onClick={() => handleDelete(order._id)}>
										Delete
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{showStatusModal && selectedOrder && (
				<OrderStatusModal
					orderId={selectedOrder.id}
					currentStatus={selectedOrder.status}
					onClose={() => setShowStatusModal(false)}
					onSave={fetchOrders}
				/>
			)}
		</div>
	);
};

export default AdminOrders;
