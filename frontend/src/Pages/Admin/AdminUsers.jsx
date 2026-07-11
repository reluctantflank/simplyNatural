/** @format */

// Pages/admin/AdminUsers.jsx
/** @format */

import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminUsers = () => {
	const [users, setUsers] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		fetchUsers();
	}, []);

	const fetchUsers = async () => {
		try {
			const { data } = await axios.get("http://localhost:5000/api/users");
			setUsers(data);
		} catch (err) {
			console.error(err);
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (id) => {
		if (window.confirm("Are you sure you want to delete this user?")) {
			try {
				await axios.delete(`http://localhost:5000/api/users/${id}`);
				fetchUsers();
			} catch (err) {
				console.error(err);
			}
		}
	};

	const getRoleBadge = (role) => {
		return role === "admin" ? "badge-admin" : "badge-user";
	};

	if (loading) {
		return <div className="admin-loading">Loading users...</div>;
	}

	return (
		<div className="admin-content">
			<div className="admin-table-header">
				<h2>Users ({users.length})</h2>
			</div>

			<div className="admin-table-wrapper">
				<table className="admin-table">
					<thead>
						<tr>
							<th>Name</th>
							<th>Email</th>
							<th>Role</th>
							<th>Phone</th>
							<th>Joined</th>
							<th>Actions</th>
						</tr>
					</thead>
					<tbody>
						{users.map((user) => (
							<tr key={user._id}>
								<td>{user.name}</td>
								<td>{user.email}</td>
								<td>
									<span className={`badge ${getRoleBadge(user.role)}`}>
										{user.role}
									</span>
								</td>
								<td>{user.phone || "N/A"}</td>
								<td>{new Date(user.createdAt).toLocaleDateString()}</td>
								<td>
									<button
										className="btn btn-delete"
										onClick={() => handleDelete(user._id)}>
										Delete
									</button>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
};

export default AdminUsers;
