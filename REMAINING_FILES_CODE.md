# Complete Code for Remaining Files

## ✅ Already Created
- Backend: 100% Complete
- Login.jsx, Signup.jsx, Auth.css
- PrivateRoute.jsx, AdminRoute.jsx  
- Header updated with auth
- Cart updated with checkout button
- Checkout.css
- Checkout.jsx

## 📝 Files to Copy & Create

### 1. OrderSuccess.jsx
Location: `frontend/src/Pages/OrderSuccess.jsx`

```jsx
/** @format */

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/cartContext.jsx';
import './OrderSuccess.css';

const OrderSuccess = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const { cart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    // Clear cart after successful order
    if (cart.length > 0) {
      localStorage.removeItem('cart');
    }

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
  }, [id, cart]);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!order) {
    return (
      <div className="order-error">
        <h2>Order not found</h2>
        <Link to="/">Go Home</Link>
      </div>
    );
  }

  return (
    <div className="order-success-page">
      <div className="container">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p className="success-message">
          Thank you for your order. We'll send you a confirmation email shortly.
        </p>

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
                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity} × ${item.price}</p>
                </div>
                <span className="item-total">${(item.quantity * item.price).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="order-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${order.itemsPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>${order.shippingPrice.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>${order.taxPrice.toFixed(2)}</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row summary-total">
              <span>Total:</span>
              <span>${order.totalPrice.toFixed(2)}</span>
            </div>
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
```

### 2. OrderSuccess.css
Location: `frontend/src/Pages/OrderSuccess.css`

```css
.order-success-page {
  padding: 60px 20px;
  min-height: 70vh;
  text-align: center;
}

.success-icon {
  width: 80px;
  height: 80px;
  background-color: var(--primary-green);
  color: var(--white);
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  margin-bottom: 20px;
}

.order-success-page h1 {
  font-size: 2.5rem;
  margin-bottom: 15px;
  color: var(--text-dark);
}

.success-message {
  font-size: 1.1rem;
  color: var(--text-light);
  margin-bottom: 40px;
}

.order-details-box {
  background-color: var(--white);
  border-radius: 8px;
  box-shadow: var(--shadow);
  padding: 40px;
  max-width: 800px;
  margin: 0 auto;
  text-align: left;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid var(--border-color);
}

.order-id {
  background-color: var(--gray-light);
  padding: 8px 15px;
  border-radius: 20px;
  font-weight: 600;
  color: var(--text-dark);
}

.order-info-section {
  margin-bottom: 30px;
}

.order-info-section h3 {
  font-size: 1.3rem;
  margin-bottom: 15px;
  color: var(--text-dark);
}

.order-item {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid var(--border-color);
}

.order-item img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
}

.order-item div {
  flex: 1;
}

.order-item h4 {
  font-size: 1rem;
  margin-bottom: 5px;
}

.item-total {
  font-weight: 700;
  color: var(--primary-green);
}

.order-summary {
  background-color: var(--gray-light);
  padding: 20px;
  border-radius: 6px;
  margin-bottom: 30px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  color: var(--text-light);
}

.summary-divider {
  height: 1px;
  background-color: var(--border-color);
  margin: 15px 0;
}

.summary-total {
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-dark);
}

.order-actions {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn-secondary {
  padding: 12px 30px;
  border: 2px solid var(--primary-green);
  background-color: transparent;
  color: var(--primary-green);
  border-radius: 4px;
  font-weight: 500;
  transition: all 0.3s ease;
  display: inline-block;
}

.btn-secondary:hover {
  background-color: var(--primary-green);
  color: var(--white);
}

@media (max-width: 768px) {
  .order-details-box {
    padding: 25px;
  }

  .order-header {
    flex-direction: column;
    gap: 15px;
    align-items: flex-start;
  }

  .order-actions {
    flex-direction: column;
  }

  .btn, .btn-secondary {
    width: 100%;
  }
}
```

### 3. MyOrders.jsx
Location: `frontend/src/Pages/MyOrders.jsx`

```jsx
/** @format */

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './MyOrders.css';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/orders/myorders');
        setOrders(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Processing':
        return 'status-processing';
      case 'Shipped':
        return 'status-shipped';
      case 'Delivered':
        return 'status-delivered';
      case 'Cancelled':
        return 'status-cancelled';
      default:
        return '';
    }
  };

  if (loading) {
    return <div className="loading-page">Loading orders...</div>;
  }

  return (
    <div className="my-orders-page">
      <div className="container">
        <h1>My Orders</h1>

        {orders.length === 0 ? (
          <div className="no-orders">
            <h2>No orders yet</h2>
            <p>Start shopping to see your orders here!</p>
            <Link to="/shop" className="btn btn-primary">Shop Now</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-card-header">
                  <div>
                    <h3>Order #{order._id.slice(-8)}</h3>
                    <p className="order-date">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <span className={`order-status ${getStatusColor(order.orderStatus)}`}>
                    {order.orderStatus}
                  </span>
                </div>

                <div className="order-items">
                  {order.orderItems.map((item) => (
                    <div key={item._id} className="order-item-row">
                      <img src={item.image} alt={item.name} />
                      <div className="order-item-info">
                        <h4>{item.name}</h4>
                        <p>Quantity: {item.quantity}</p>
                      </div>
                      <span className="order-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <span>Total:</span>
                    <strong>${order.totalPrice.toFixed(2)}</strong>
                  </div>
                  <Link to={`/order-success/${order._id}`} className="btn btn-primary view-order-btn">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
```

### 4. MyOrders.css
Location: `frontend/src/Pages/MyOrders.css`

```css
.my-orders-page {
  padding: 60px 0;
  min-height: 70vh;
}

.my-orders-page h1 {
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: var(--text-dark);
}

.no-orders {
  text-align: center;
  padding: 60px 20px;
}

.no-orders h2 {
  font-size: 2rem;
  margin-bottom: 15px;
  color: var(--text-dark);
}

.no-orders p {
  font-size: 1.1rem;
  color: var(--text-light);
  margin-bottom: 30px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

.order-card {
  background-color: var(--white);
  border-radius: 8px;
  box-shadow: var(--shadow);
  overflow: hidden;
}

.order-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  background-color: var(--gray-light);
  border-bottom: 1px solid var(--border-color);
}

.order-card-header h3 {
  font-size: 1.2rem;
  margin-bottom: 5px;
  color: var(--text-dark);
}

.order-date {
  font-size: 0.9rem;
  color: var(--text-light);
}

.order-status {
  padding: 6px 15px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
}

.status-processing {
  background-color: #fff3cd;
  color: #856404;
}

.status-shipped {
  background-color: #d1ecf1;
  color: #0c5460;
}

.status-delivered {
  background-color: #d4edda;
  color: #155724;
}

.status-cancelled {
  background-color: #f8d7da;
  color: #721c24;
}

.order-items {
  padding: 20px 25px;
}

.order-item-row {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid var(--border-color);
}

.order-item-row:last-child {
  border-bottom: none;
}

.order-item-row img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
}

.order-item-info {
  flex: 1;
}

.order-item-info h4 {
  font-size: 1rem;
  margin-bottom: 5px;
}

.order-item-info p {
  font-size: 0.85rem;
  color: var(--text-light);
}

.order-item-price {
  font-weight: 700;
  color: var(--text-dark);
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 25px;
  background-color: var(--gray-light);
  border-top: 1px solid var(--border-color);
}

.order-total {
  font-size: 1.2rem;
}

.order-total strong {
  color: var(--primary-green);
  margin-left: 10px;
}

.view-order-btn {
  padding: 10px 25px;
  font-size: 0.95rem;
}

@media (max-width: 768px) {
  .order-card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }

  .order-footer {
    flex-direction: column;
    gap: 15px;
  }

  .view-order-btn {
    width: 100%;
  }
}
```

---

## Continue in next message for Admin files...

The file is getting long. I'll create a Part 2 with Admin panel files.
