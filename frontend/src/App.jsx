/** @format */

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/authContext";
import { CartProvider } from "./context/cartContext";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Home from "./Pages/Home";
import Shop from "./Pages/Shop";
import Cart from "./Pages/Cart";
import Checkout from "./Pages/Checkout";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";
import Profile from "./Pages/Profile";
import MyOrders from "./Pages/MyOrders";
import OrderSuccess from "./Pages/OrderSuccess";
import Admin from "./Pages/Admin/Admin";
import PrivateRoute from "./Components/PrivateRoute";
import AdminRoute from "./Components/AdminRoute";
import AdminDashboard from "./Pages/Admin/AdminDashboard";
import AdminProducts from "./Pages/Admin/AdminProducts";
import AdminOrders from "./Pages/Admin/AdminOrders";
import AdminUsers from "./Pages/Admin/AdminUsers";

function AppContent() {
	return (
		<div className="App">
			<Header />
			<main className="main-content">
				<Routes>
					{/* Public Routes */}
					<Route path="/" element={<Home />} />
					<Route path="/shop" element={<Shop />} />
					<Route path="/cart" element={<Cart />} />
					<Route path="/checkout" element={<Checkout />} />
					<Route path="/about" element={<About />} />
					<Route path="/contact" element={<Contact />} />

					{/* Auth Routes */}
					<Route path="/login" element={<Login />} />
					<Route path="/signup" element={<Signup />} />

					{/* Protected Routes */}
					<Route
						path="/profile"
						element={
							<PrivateRoute>
								<Profile />
							</PrivateRoute>
						}
					/>
					<Route
						path="/my-orders"
						element={
							<PrivateRoute>
								<MyOrders />
							</PrivateRoute>
						}
					/>
					<Route
						path="/order-success/:id"
						element={
							<PrivateRoute>
								<OrderSuccess />
							</PrivateRoute>
						}
					/>

					{/* ✅ ADMIN ROUTES - COMPLETE! */}
					<Route
						path="/admin"
						element={
							<AdminRoute>
								<Admin />
							</AdminRoute>
						}
					/>
					<Route
						path="/admin/dashboard"
						element={
							<AdminRoute>
								<AdminDashboard />
							</AdminRoute>
						}
					/>
					<Route
						path="/admin/products"
						element={
							<AdminRoute>
								<AdminProducts />
							</AdminRoute>
						}
					/>
					<Route
						path="/admin/orders"
						element={
							<AdminRoute>
								<AdminOrders />
							</AdminRoute>
						}
					/>
					<Route
						path="/admin/users"
						element={
							<AdminRoute>
								<AdminUsers />
							</AdminRoute>
						}
					/>

					{/* Catch all */}
					<Route path="*" element={<Home />} />
				</Routes>
			</main>
			<Footer />
		</div>
	);
}

function App() {
	return (
		<AuthProvider>
			<CartProvider>
				<Router>
					<AppContent />
				</Router>
			</CartProvider>
		</AuthProvider>
	);
}

export default App;
