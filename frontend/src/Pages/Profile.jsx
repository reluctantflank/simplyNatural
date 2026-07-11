/** @format */

// Pages/Profile.jsx
/** @format */

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/authContext";
import "./Profile.css";

const Profile = () => {
	const { user, updateUser } = useAuth();
	const navigate = useNavigate();
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phone: "",
		address: { street: "", city: "", state: "", zipCode: "", country: "" },
		password: "",
	});
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (user) {
			setFormData({
				name: user.name || "",
				email: user.email || "",
				phone: user.phone || "",
				address: user.address || {
					street: "",
					city: "",
					state: "",
					zipCode: "",
					country: "",
				},
				password: "",
			});
		}
	}, [user]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		if (name.startsWith("address.")) {
			const field = name.split(".")[1];
			setFormData((prev) => ({
				...prev,
				address: { ...prev.address, [field]: value },
			}));
		} else {
			setFormData((prev) => ({ ...prev, [name]: value }));
		}
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError("");
		setLoading(true);

		try {
			const updateData = {
				name: formData.name,
				email: formData.email,
				phone: formData.phone,
				address: formData.address,
			};

			if (formData.password) {
				updateData.password = formData.password;
			}

			const { data } = await axios.put(
				"http://localhost:5000/api/auth/profile",
				updateData,
			);
			updateUser(data);
			alert("Profile updated successfully!");
		} catch (err) {
			setError(err.response?.data?.error || "Update failed");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="profile-page">
			<div className="container">
				<div className="page-header">
					<h1>My Profile</h1>
					<p>Manage your account information</p>
				</div>

				<div className="profile-content">
					<div className="profile-card">
						<h2>Account Information</h2>

						{error && <div className="profile-error">{error}</div>}

						<form onSubmit={handleSubmit} className="profile-form">
							<div className="form-row">
								<div className="form-group">
									<label htmlFor="name">Full Name</label>
									<input
										type="text"
										id="name"
										name="name"
										value={formData.name}
										onChange={handleChange}
										required
									/>
								</div>
								<div className="form-group">
									<label htmlFor="email">Email</label>
									<input
										type="email"
										id="email"
										name="email"
										value={formData.email}
										onChange={handleChange}
										required
									/>
								</div>
							</div>

							<div className="form-group">
								<label htmlFor="phone">Phone</label>
								<input
									type="tel"
									id="phone"
									name="phone"
									value={formData.phone}
									onChange={handleChange}
								/>
							</div>

							<div className="form-row">
								<div className="form-group">
									<label htmlFor="address.street">Street Address</label>
									<input
										type="text"
										id="address.street"
										name="address.street"
										value={formData.address.street}
										onChange={handleChange}
									/>
								</div>
								<div className="form-group">
									<label htmlFor="address.city">City</label>
									<input
										type="text"
										id="address.city"
										name="address.city"
										value={formData.address.city}
										onChange={handleChange}
									/>
								</div>
							</div>

							<div className="form-row">
								<div className="form-group">
									<label htmlFor="address.state">State</label>
									<input
										type="text"
										id="address.state"
										name="address.state"
										value={formData.address.state}
										onChange={handleChange}
									/>
								</div>
								<div className="form-group">
									<label htmlFor="address.zipCode">ZIP Code</label>
									<input
										type="text"
										id="address.zipCode"
										name="address.zipCode"
										value={formData.address.zipCode}
										onChange={handleChange}
									/>
								</div>
							</div>

							<div className="form-group">
								<label htmlFor="address.country">Country</label>
								<input
									type="text"
									id="address.country"
									name="address.country"
									value={formData.address.country}
									onChange={handleChange}
								/>
							</div>

							<div className="form-group">
								<label htmlFor="password">New Password (optional)</label>
								<input
									type="password"
									id="password"
									name="password"
									value={formData.password}
									onChange={handleChange}
									placeholder="Leave blank to keep current"
								/>
							</div>

							<button
								type="submit"
								className="btn btn-primary profile-submit"
								disabled={loading}>
								{loading ? "Updating..." : "Update Profile"}
							</button>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Profile;
