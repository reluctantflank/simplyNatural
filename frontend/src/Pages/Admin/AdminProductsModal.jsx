/** @format */

// Pages/admin/AdminProductsModal.jsx
/** @format */

import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminProductsModal = ({ product, onClose, onSave }) => {
	const [formData, setFormData] = useState({
		name: "",
		price: "",
		category: "",
		image: "",
		description: "",
		shortDescription: "",
		inStock: true,
		rating: 5,
		reviews: 0,
		isFeatured: false,
		isNew: false,
	});

	useEffect(() => {
		if (product) {
			setFormData(product);
		}
	}, [product]);

	const handleChange = (e) => {
		const { name, value, type, checked } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: type === "checkbox" ? checked : value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			if (product) {
				await axios.put(
					`http://localhost:5000/api/products/${product._id}`,
					formData,
				);
			} else {
				await axios.post("http://localhost:5000/api/products", formData);
			}
			onSave();
			onClose();
		} catch (err) {
			console.error(err);
		}
	};

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal" onClick={(e) => e.stopPropagation()}>
				<h2>{product ? "Edit Product" : "Add New Product"}</h2>

				<form onSubmit={handleSubmit}>
					<div className="form-row">
						<div className="form-group">
							<label>Name</label>
							<input
								type="text"
								name="name"
								value={formData.name}
								onChange={handleChange}
								required
							/>
						</div>
						<div className="form-group">
							<label>Price ($)</label>
							<input
								type="number"
								name="price"
								value={formData.price}
								onChange={handleChange}
								required
								step="0.01"
							/>
						</div>
					</div>

					<div className="form-row">
						<div className="form-group">
							<label>Category</label>
							<select
								name="category"
								value={formData.category}
								onChange={handleChange}
								required>
								<option value="">Select Category</option>
								<option value="Plants">Plants</option>
								<option value="Cactus">Cactus</option>
							</select>
						</div>
						<div className="form-group">
							<label>Rating (0-5)</label>
							<input
								type="number"
								name="rating"
								value={formData.rating}
								onChange={handleChange}
								min="0"
								max="5"
								step="0.1"
							/>
						</div>
					</div>

					<div className="form-group">
						<label>Image URL</label>
						<input
							type="url"
							name="image"
							value={formData.image}
							onChange={handleChange}
							required
						/>
					</div>

					<div className="form-group">
						<label>Short Description</label>
						<input
							type="text"
							name="shortDescription"
							value={formData.shortDescription}
							onChange={handleChange}
						/>
					</div>

					<div className="form-group">
						<label>Description</label>
						<textarea
							name="description"
							value={formData.description}
							onChange={handleChange}
							rows="3"
						/>
					</div>

					<div className="form-row">
						<div className="form-group">
							<label>
								<input
									type="checkbox"
									name="inStock"
									checked={formData.inStock}
									onChange={handleChange}
								/>
								In Stock
							</label>
						</div>
						<div className="form-group">
							<label>
								<input
									type="checkbox"
									name="isFeatured"
									checked={formData.isFeatured}
									onChange={handleChange}
								/>
								Featured
							</label>
						</div>
						<div className="form-group">
							<label>
								<input
									type="checkbox"
									name="isNew"
									checked={formData.isNew}
									onChange={handleChange}
								/>
								New
							</label>
						</div>
					</div>

					<div className="modal-actions">
						<button type="button" className="btn btn-cancel" onClick={onClose}>
							Cancel
						</button>
						<button type="submit" className="btn btn-save">
							{product ? "Update Product" : "Add Product"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default AdminProductsModal;
