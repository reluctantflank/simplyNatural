/** @format */

import React, { createContext, useContext, useState, useEffect } from "react";
// Remove jwtDecode - not needed for simple version

export const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loading, setLoading] = useState(true);

	// Load from localStorage on app start
	useEffect(() => {
		const savedUser = localStorage.getItem("user");
		console.log("🔍 Loading saved user:", !!savedUser);

		if (savedUser) {
			try {
				const userData = JSON.parse(savedUser);
				console.log("✅ User restored:", userData);
				setUser(userData);
			} catch (error) {
				console.error("❌ Invalid saved user");
				localStorage.removeItem("user");
			}
		}
		setLoading(false);
	}, []);

	const login = (token, userData) => {
		console.log("🔐 Login success:", userData);
		localStorage.setItem("token", token);
		localStorage.setItem("user", JSON.stringify(userData));
		setUser(userData);
	};

	const logout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setUser(null);
		console.log("👋 Logged out");
	};

	const updateUser = (authData) => {
		if (authData?.token) {
			localStorage.setItem("token", authData.token);
		}

		if (authData?.user) {
			localStorage.setItem("user", JSON.stringify(authData.user));
			setUser(authData.user);
		}
	};

	const value = {
		user,
		login,
		logout,
		updateUser,
		loading,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
