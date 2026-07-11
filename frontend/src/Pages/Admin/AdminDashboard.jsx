/** @format */

import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import axios from "axios";
import "./Admin.css";

const AdminDashboard = () => {
	const [stats, setStats] = useState({
		products: 0,
		orders: 0,
		users: 0,
		revenue: 0,
	});
	const [recentOrders, setRecentOrders] = useState([]);
	const [loading, setLoading] = useState(true);
	const location = useLocation();

	useEffect(() => {
		const fetchStats = async () => {
			try {
				const [productsRes, ordersRes, usersRes] = await Promise.all([
					axios.get("http://localhost:5000/api/products"),
					axios.get("http://localhost:5000/api/orders"),
					axios.get("http://localhost:5000/api/users"),
				]);

				const revenue = ordersRes.data.reduce(
					(sum, order) => sum + order.totalPrice,
					0,
				);

				setStats({
					products: productsRes.data.length,
					orders: ordersRes.data.length,
					users: usersRes.data.length,
					revenue: revenue.toFixed(2),
				});

				setRecentOrders(ordersRes.data.slice(0, 5));
			} catch (err) {
				console.error("Dashboard stats error:", err);
			} finally {
				setLoading(false);
			}
		};

		fetchStats();
	}, []);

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
		return (
			<div className="admin-page">
				<aside className="admin-sidebar">
					<h2>Admin Panel</h2>
					<nav>
						<Link
							to="/admin"
							className={
								location.pathname === "/admin" ||
								location.pathname === "/admin/"
									? "active"
									: ""
							}>
							📊 Dashboard
						</Link>
						<Link
							to="/admin/products"
							className={
								location.pathname === "/admin/products" ? "active" : ""
							}>
							📦 Products
						</Link>
						<Link
							to="/admin/orders"
							className={location.pathname === "/admin/orders" ? "active" : ""}>
							🛒 Orders
						</Link>
						<Link
							to="/admin/users"
							className={location.pathname === "/admin/users" ? "active" : ""}>
							👥 Users
						</Link>
					</nav>
				</aside>
				<main className="admin-content">
					<div className="admin-loading">
						<div>📊 Loading Dashboard...</div>
					</div>
				</main>
			</div>
		);
	}

	return (
		<div className="admin-page">
			{/* Sidebar */}
			<aside className="admin-sidebar">
				<h2>Admin Panel</h2>
				<nav>
					<Link
						to="/admin"
						className={
							location.pathname === "/admin" || location.pathname === "/admin/"
								? "active"
								: ""
						}>
						📊 Dashboard
					</Link>
					<Link
						to="/admin/products"
						className={location.pathname === "/admin/products" ? "active" : ""}>
						📦 Products ({stats.products})
					</Link>
					<Link
						to="/admin/orders"
						className={location.pathname === "/admin/orders" ? "active" : ""}>
						🛒 Orders ({stats.orders})
					</Link>
					<Link
						to="/admin/users"
						className={location.pathname === "/admin/users" ? "active" : ""}>
						👥 Users ({stats.users})
					</Link>
				</nav>
			</aside>

			{/* Main Content */}
			<main className="admin-content">
				<h1>Dashboard Overview</h1>
				<p className="admin-error" style={{ display: "none" }}>
					{/* Error state hidden by default */}
				</p>

				{/* Stats Cards */}
				<div className="stats-grid">
					<div className="stat-card">
						<div className="stat-icon">📦</div>
						<h3>Total Products</h3>
						<div className="stat-value">{stats.products}</div>
					</div>
					<div className="stat-card">
						<div className="stat-icon">🛒</div>
						<h3>Total Orders</h3>
						<div className="stat-value">{stats.orders}</div>
					</div>
					<div className="stat-card">
						<div className="stat-icon">👥</div>
						<h3>Total Users</h3>
						<div className="stat-value">{stats.users}</div>
					</div>
					<div className="stat-card">
						<div className="stat-icon">💰</div>
						<h3>Total Revenue</h3>
						<div className="stat-value">${stats.revenue}</div>
					</div>
				</div>

				{/* Recent Orders */}
				<div className="recent-section">
					<h2>Recent Orders</h2>
					<div className="admin-table-wrapper">
						<table className="admin-table">
							<thead>
								<tr>
									<th>Order ID</th>
									<th>Customer</th>
									<th>Total</th>
									<th>Status</th>
									<th>Date</th>
								</tr>
							</thead>
							<tbody>
								{recentOrders.length === 0 ? (
									<tr>
										<td
											colSpan="5"
											style={{
												textAlign: "center",
												padding: "40px",
												color: "var(--text-light)",
											}}>
											No orders yet
										</td>
									</tr>
								) : (
									recentOrders.map((order) => (
										<tr key={order._id}>
											<td>
												<strong>#{order._id.slice(-8)}</strong>
											</td>
											<td>{order.user?.name || "N/A"}</td>
											<td>
												<strong>${order.totalPrice.toFixed(2)}</strong>
											</td>
											<td>
												<span
													className={`badge ${getStatusBadge(order.orderStatus)}`}>
													{order.orderStatus}
												</span>
											</td>
											<td>{new Date(order.createdAt).toLocaleDateString()}</td>
										</tr>
									))
								)}
							</tbody>
						</table>
					</div>
				</div>
			</main>
		</div>
	);
};

export default AdminDashboard;
