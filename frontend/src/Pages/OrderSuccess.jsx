import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/orders/${id}`);
        setOrder(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) return <div className="loading">Loading...</div>;
  if (!order) return <div className="order-error"><h2>Order not found</h2></div>;

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p className="success-message">Thank you for your order.</p>
        <div className="order-details-box">
          <div className="order-header">
            <h2>Order Details</h2>
            <span className="order-id">Order #{order._id.slice(-8)}</span>
          </div>
          <div className="order-info-section">
            <h3>Shipping Address</h3>
            <p>{order.shippingAddress.fullName}</p>
            <p>{order.shippingAddress.address}</p>
            <p>{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
            <p>{order.shippingAddress.country}</p>
            <p>Phone: {order.shippingAddress.phone}</p>
          </div>
          <div className="order-info-section">
            <h3>Order Items</h3>
            {order.orderItems.map((item) => (
              <div key={item._id} className="order-item">
                <img src={item.image} alt={item.name} />
                <div><h4>{item.name}</h4><p>Qty: {item.quantity} × ${item.price.toFixed(2)}</p></div>
                <span className="item-total">${(item.quantity * item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="order-summary">
            <div className="summary-row"><span>Subtotal:</span><span>${order.itemsPrice.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping:</span><span>${order.shippingPrice.toFixed(2)}</span></div>
            <div className="summary-row"><span>Tax:</span><span>${order.taxPrice.toFixed(2)}</span></div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total"><span>Total:</span><span>${order.totalPrice.toFixed(2)}</span></div>
          </div>
          <div className="order-actions">
            <Link to="/my-orders" className="btn btn-primary">View My Orders</Link>
            <Link to="/shop" className="btn-secondary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
