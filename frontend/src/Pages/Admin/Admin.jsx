/** @format */

// Pages/admin/Admin.jsx
/** @format */

import React from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import AdminProducts from "./AdminProducts";
import AdminOrders from "./AdminOrders";
import AdminUsers from "./AdminUsers";
import AdminRoute from "../../Components/AdminRoute";
import "./Admin.css";

const Admin = () => {
	const location = useLocation();

	return (
		<AdminRoute>
			<div className="admin-page">
				<Routes location={location} key={location.pathname}>
					<Route path="/" element={<AdminDashboard />} />
					<Route path="/products" element={<AdminProducts />} />
					<Route path="/orders" element={<AdminOrders />} />
					<Route path="/users" element={<AdminUsers />} />
					<Route path="*" element={<Navigate to="/admin" replace />} />
				</Routes>
			</div>
		</AdminRoute>
	);
};

export default Admin;
