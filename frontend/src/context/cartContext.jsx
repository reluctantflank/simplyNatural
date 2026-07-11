/** @format */

// context/cartContext.jsx - CREATE THIS FILE
import React, { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
	const [cart, setCart] = useState([]);

	useEffect(() => {
		const savedCart = localStorage.getItem("cart");
		if (savedCart) setCart(JSON.parse(savedCart));
	}, []);

	useEffect(() => {
		localStorage.setItem("cart", JSON.stringify(cart));
	}, [cart]);

	const addToCart = (product) => {
		setCart((prev) => {
			const existing = prev.find((item) => item._id === product._id);
			if (existing) {
				return prev.map((item) =>
					item._id === product._id
						? { ...item, quantity: item.quantity + 1 }
						: item,
				);
			}
			return [...prev, { ...product, quantity: 1 }];
		});
	};

	const removeFromCart = (id) => {
		setCart((prev) => prev.filter((item) => item._id !== id));
	};

	const updateQuantity = (id, quantity) => {
		if (quantity <= 0) {
			removeFromCart(id);
			return;
		}
		setCart((prev) =>
			prev.map((item) => (item._id === id ? { ...item, quantity } : item)),
		);
	};

	const getTotal = () => {
		return cart.reduce((total, item) => total + item.price * item.quantity, 0);
	};

	const clearCart = () => setCart([]);

	return (
		<CartContext.Provider
			value={{
				cart,
				addToCart,
				removeFromCart,
				updateQuantity,
				getTotal,
				clearCart,
			}}>
			{children}
		</CartContext.Provider>
	);
};
