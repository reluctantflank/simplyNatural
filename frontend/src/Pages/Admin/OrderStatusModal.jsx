/** @format */

// Pages/admin/OrderStatusModal.jsx
/** @format */

import React, { useState } from "react";
import axios from "axios";

const OrderStatusModal = ({ orderId, currentStatus, onClose, onSave }) => {
	const [status, setStatus] = useState(currentStatus);

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			await axios.put(`http://localhost:5000/api/orders/${orderId}/status`, {
				orderStatus: status,
			});
			onSave();
			onClose();
		} catch (err) {
			console.error(err);
		}
	};

	return (
		<div className="modal-overlay" onClick={onClose}>
			<div className="modal" onClick={(e) => e.stopPropagation()}>
				<h2>Update Order Status</h2>

				<form onSubmit={handleSubmit}>
					<div className="form-group">
						<label htmlFor="status">Order Status</label>
						<select
							id="status"
							value={status}
							onChange={(e) => setStatus(e.target.value)}
							className="status-select"
							required>
							<option value="Processing">Processing</option>
							<option value="Shipped">Shipped</option>
							<option value="Delivered">Delivered</option>
							<option value="Cancelled">Cancelled</option>
						</select>
					</div>

					<div className="modal-actions">
						<button type="button" className="btn btn-cancel" onClick={onClose}>
							Cancel
						</button>
						<button type="submit" className="btn btn-save">
							Update Status
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default OrderStatusModal;
