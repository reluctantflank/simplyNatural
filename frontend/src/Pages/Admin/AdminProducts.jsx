/** @format */

// Pages/admin/AdminProducts.jsx
/** @format */

import React, { useState, useEffect } from "react";
import axios from "axios";
import AdminProductsModal from "./AdminProductsModal";

const AdminProducts = () => {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [showModal, setShowModal] = useState(false);
	const [editingProduct, setEditingProduct] = useState(null);

	useEffect(() => {
		fetchProducts();
	}, []);

	const fetchProducts = async () => {
		try {
			const { data } = await axios.get("http://localhost:5000/api/products");
			setProducts(data);
		} catch (err) {
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (id) => {
		if (window.confirm("Are you sure you want to delete this product?")) {
			try {
				await axios.delete(`http://localhost:5000/api/products/${id}`);
				fetchProducts();
			} catch (err) {
				console.error(err);
			}
		}
	};

	const handleEdit = (product) => {
		setEditingProduct(product);
		setShowModal(true);
	};

	const handleCloseModal = () => {
		setShowModal(false);
		setEditingProduct(null);
	};

	if (loading) {
		return <div className="admin-loading">Loading products...</div>;
	}

	return (
		<div className="admin-content">
			<div className="admin-table-header">
				<h2>Products ({products.length})</h2>
				<button className="btn btn-add" onClick={() => setShowModal(true)}>
					Add New Product
				</button>
			</div>

			<div className="admin-table-wrapper">
				<table className="admin-table">
					<thead>
						<tr>
							<th>Image</th>
							<th>Name</th>
							<th>Category</th>
							<th>Price</th>
							<th>Stock</th>
							<th>Rating</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{products.map((product) => (
							<tr key={product._id}>
								<td>
									<img src={product.image} alt={product.name} />
								</td>
								<td>{product.name}</td>
								<td>{product.category}</td>
								<td>${product.price}</td>
								<td>
									<span
										className={`badge ${product.inStock ? "badge-instock" : "badge-outofstock"}`}>
										{product.inStock ? "In Stock" : "Out of Stock"}
									</span>
								</td>
								<td>
									{product.rating} ⭐ ({product.reviews})
								</td>
								<td>
									<button
										className="btn btn-edit"
										onClick={() => handleEdit(product)}>
										Edit
									</button>
									<button
										className="btn btn-delete"
										onClick={() => handleDelete(product._id)}>
										Delete
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>

			{showModal && (
				<AdminProductsModal
					product={editingProduct}
					onClose={handleCloseModal}
					onSave={fetchProducts}
				/>
			)}
		</div>
	);
};

export default AdminProducts;
