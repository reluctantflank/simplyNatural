/** @format */

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/cartContext.jsx";
import { useAuth } from "../context/authContext";
import "./Header.css";

const Header = () => {
	const { cart } = useCart();
	const { user, logout } = useAuth(); // Removed isAdmin() - use user.role directly
	const [showUserMenu, setShowUserMenu] = useState(false);
	const navigate = useNavigate();
	const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

	const handleLogout = () => {
		logout();
		setShowUserMenu(false);
		navigate("/");
	};

	return (
		<header className="header">
			<div className="container header-container">
				<Link to="/" className="logo">
					<span className="logo-icon">🌿</span>
					<span className="logo-text">Simply Natural</span>
				</Link>

				<nav className="nav">
					<Link to="/" className="nav-link">
						Home
					</Link>
					<Link to="/shop" className="nav-link">
						Shop
					</Link>
					<Link to="/about" className="nav-link">
						About
					</Link>
					<Link to="/contact" className="nav-link">
						Contact
					</Link>

					{/* ✅ Admin link in nav for admins */}
					{user?.role === "admin" && (
						<Link to="/admin" className="nav-link admin-link">
							🛠️ Admin
						</Link>
					)}
				</nav>

				<div className="header-actions">
					<Link to="/cart" className="cart-icon">
						<svg
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							stroke="currentColor"
							strokeWidth="2">
							<path d="M9 2L6 6H3V20C3 21.1046 3.89543 22 5 22H19C20.1046 22 21 21.1046 21 20V6H18L15 2H9Z" />
							<path d="M6 6C6 6 6 6" />
							<path d="M18 6C18 6 18 6" />
						</svg>
						{cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
					</Link>

					{user ? (
						<div className="user-menu">
							<button
								className="user-button"
								onClick={() => setShowUserMenu(!showUserMenu)}>
								<span className="user-icon">👤</span>
								<span className="user-name">{user.name}</span>
							</button>

							{showUserMenu && (
								<div className="user-dropdown">
									{/* ✅ Admin link in dropdown for admins */}
									{user.role === "admin" && (
										<Link to="/admin" onClick={() => setShowUserMenu(false)}>
											🛠️ Admin Panel
										</Link>
									)}

									<Link to="/profile" onClick={() => setShowUserMenu(false)}>
										Profile
									</Link>
									<Link to="/my-orders" onClick={() => setShowUserMenu(false)}>
										My Orders
									</Link>
									<button onClick={handleLogout}>Logout</button>
								</div>
							)}
						</div>
					) : (
						<Link to="/login" className="btn btn-primary login-btn">
							Login
						</Link>
					)}
				</div>
			</div>
		</header>
	);
};

export default Header;
