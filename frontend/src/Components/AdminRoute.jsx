/** @format */

// Components/AdminRoute.jsx
import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/authContext";

const AdminRoute = ({ children }) => {
	const { user } = useAuth();

	// Not logged in → Login page
	if (!user) {
		return <Navigate to="/login" replace />;
	}

	// Logged in but not admin → Home page (NOT admin panel)
	if (user.role !== "admin") {
		console.log("Access denied - not admin:", user.role); // Debug
		return <Navigate to="/" replace />; // ✅ Fixed: Go to home, not admin
	}

	return children;
};

export default AdminRoute;
