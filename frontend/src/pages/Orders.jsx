import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orders, inventory } from '../services/api';
import { formatCurrency } from '../utils/currency';
import LiveBackground from '../components/LiveBackground';

function Orders({ user, setUser }) {
  const [orderList, setOrderList] = useState([]);
  const [products, setProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(null);
  const [formData, setFormData] = useState({ 
    customer_name: '', 
    customer_email: '', 
    customer_address: '',
    customer_phone: '',
    items: [{ product_id: '', quantity: 1 }] 
  });
  const [editFormData, setEditFormData] = useState({ 
    customer_name: '', 
    customer_email: '', 
    customer_address: '',
    customer_phone: '',
    items: [{ product_id: '', quantity: 1 }] 
  });

  useEffect(() => {
    loadOrders();
    loadProducts();
  }, []);

  const loadOrders = async () => {
    try {
      const res = await orders.getAll();
      setOrderList(res.data);
    } catch (err) {
      console.error('Failed to load orders');
    }
  };

  const loadProducts = async () => {
    try {
      const res = await inventory.getAll();
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to load products');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        items: formData.items.map(item => ({
          product_id: parseInt(item.product_id),
          quantity: parseInt(item.quantity)
        }))
      };
      await orders.create(submitData);
      setShowForm(false);
      setFormData({ customer_name: '', customer_email: '', customer_address: '', customer_phone: '', items: [{ product_id: '', quantity: 1 }] });
      loadOrders();
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to create order');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await orders.updateStatus(id, status);
      loadOrders();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const viewOrderDetails = (orderId) => {
    window.open(`/order-receipt/${orderId}`, '_blank');
  };

  const handleDeleteOrder = async (orderId) => {
    if (!window.confirm('Are you sure you want to delete this order?')) return;
    
    try {
      await orders.delete(orderId);
      loadOrders();
      alert('Order deleted successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete order');
    }
  };

  const handleEditOrder = async (orderId) => {
    try {
      const res = await orders.getById(orderId);
      const order = res.data;
      setEditFormData({
        customer_name: order.customer_name,
        customer_email: order.customer_email || '',
        customer_address: order.customer_address || '',
        customer_phone: order.customer_phone || '',
        items: order.items?.map(item => ({
          product_id: item.product_id,
          quantity: item.quantity
        })) || [{ product_id: '', quantity: 1 }]
      });
      setShowEditForm(orderId);
    } catch (err) {
      alert('Failed to load order details');
    }
  };

  const handleUpdateOrder = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...editFormData,
        items: editFormData.items.map(item => ({
          product_id: parseInt(item.product_id),
          quantity: parseInt(item.quantity)
        }))
      };
      await orders.update(showEditForm, submitData);
      setShowEditForm(null);
      loadOrders();
      alert('Order updated successfully');
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to update order');
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { product_id: '', quantity: 1 }]
    });
  };

  const removeItem = (index) => {
    if (formData.items.length > 1) {
      const newItems = formData.items.filter((_, i) => i !== index);
      setFormData({ ...formData, items: newItems });
    }
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const updateEditItem = (index, field, value) => {
    const newItems = [...editFormData.items];
    newItems[index][field] = value;
    setEditFormData({ ...editFormData, items: newItems });
  };

  const addEditItem = () => {
    setEditFormData({
      ...editFormData,
      items: [...editFormData.items, { product_id: '', quantity: 1 }]
    });
  };

  const removeEditItem = (index) => {
    if (editFormData.items.length > 1) {
      const newItems = editFormData.items.filter((_, i) => i !== index);
      setEditFormData({ ...editFormData, items: newItems });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <div style={{ minHeight: '100vh' }}>
      <LiveBackground />
      <nav className="nav">
        <div>
          <Link to="/">Dashboard</Link>
          <Link to="/inventory">Inventory</Link>
          <Link to="/orders">Orders</Link>
          {(user.role === 'superadmin' || user.role === 'admin') && <Link to="/suppliers">Suppliers</Link>}
          {user.role === 'superadmin' && <Link to="/warehouses">Warehouses</Link>}
          {user.role === 'superadmin' && <Link to="/users">Users</Link>}
        </div>
        <div className="user-info">
          <span>{user.username}</span>
          <span className={`badge badge-${user.role}`}>{user.role}</span>
          <button onClick={handleLogout} className="btn btn-danger btn-sm">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="page-header">
          <h1>Order Management</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? '✕ Cancel' : '+ Create Order'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h3>Create New Order</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Customer Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., John Doe, ABC Company (2-100 chars)"
                    value={formData.customer_name}
                    onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="form-group">
                  <label>Customer Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g., customer@example.com"
                    value={formData.customer_email}
                    onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>Valid email format required</small>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Customer Phone (Optional)</label>
                  <input
                    type="tel"
                    placeholder="e.g., +1-234-567-8900 (max 20 chars)"
                    value={formData.customer_phone}
                    onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                    maxLength={20}
                  />
                </div>
                <div className="form-group">
                  <label>Customer Address (Optional)</label>
                  <textarea
                    placeholder="Enter delivery address (max 500 chars)"
                    value={formData.customer_address}
                    onChange={(e) => setFormData({ ...formData, customer_address: e.target.value })}
                    rows="2"
                    maxLength={500}
                  />
                </div>
              </div>
              
              <h4 style={{ marginTop: '20px', marginBottom: '10px' }}>
                Order Items <span style={{ color: '#dc3545' }}>*</span>
                <small style={{ color: '#666', fontSize: '12px', fontWeight: 'normal', marginLeft: '10px' }}>
                  (At least 1 item required)
                </small>
              </h4>
              {formData.items.map((item, index) => (
                <div key={index} className="form-row" style={{ marginBottom: '10px', alignItems: 'end' }}>
                  <div className="form-group">
                    <label>Product {index + 1}</label>
                    <select
                      value={item.product_id}
                      onChange={(e) => updateItem(index, 'product_id', e.target.value)}
                      required
                    >
                      <option value="">Select Product</option>
                      {products.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.sku}) - {formatCurrency(p.price, p.currency)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Quantity</label>
                    <input
                      type="number"
                      placeholder="e.g., 5 (min: 1)"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                      required
                      min="1"
                    />
                  </div>
                  <div className="form-group" style={{ minWidth: 'auto' }}>
                    <button 
                      type="button" 
                      onClick={() => removeItem(index)}
                      className="btn btn-danger btn-sm"
                      disabled={formData.items.length === 1}
                      style={{ 
                        opacity: formData.items.length === 1 ? 0.5 : 1,
                        cursor: formData.items.length === 1 ? 'not-allowed' : 'pointer'
                      }}
                      title={formData.items.length === 1 ? 'Cannot remove the last item' : 'Remove this item'}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              ))}
              <button type="button" onClick={addItem} className="btn btn-sm" style={{ marginBottom: '15px' }}>
                + Add Another Item
              </button>
              <br />
              <button type="submit" className="btn btn-primary">Create Order</button>
            </form>
          </div>
        )}

        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>All Orders ({orderList.length})</h3>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Contact</th>
                <th>Items</th>
                <th>Status</th>
                <th>Created By</th>
                <th>Date</th>
                <th>Actions</th>
                <th>Delete</th>
              </tr>
            </thead>
            <tbody>
              {orderList.length === 0 ? (
                <tr>
                  <td colSpan="9" style={{ textAlign: 'center', padding: '40px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px', opacity: 0.3 }}>🛒</div>
                    <p style={{ color: '#999' }}>No orders yet</p>
                  </td>
                </tr>
              ) : (
                orderList.map(order => (
                  <tr key={order.id}>
                    <td><strong>#{order.id}</strong></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span>👤</span>
                        <div>
                          <div>{order.customer_name}</div>
                          <div style={{ fontSize: '12px', color: '#666' }}>{order.customer_email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '12px' }}>
                        {order.customer_phone && <div>📞 {order.customer_phone}</div>}
                        {order.customer_address && <div>📍 {order.customer_address.substring(0, 30)}{order.customer_address.length > 30 ? '...' : ''}</div>}
                        {!order.customer_phone && !order.customer_address && <span style={{ color: '#999' }}>-</span>}
                      </div>
                    </td>
                    <td style={{ fontSize: '12px' }}>{order.items || 'N/A'}</td>
                    <td>
                      <span className={`badge badge-${order.status}`}>{order.status}</span>
                    </td>
                    <td>{order.created_by_name}</td>
                    <td>📅 {new Date(order.created_at).toLocaleDateString()}</td>
                    <td>
                      <div style={{ display: 'flex', gap: '5px', alignItems: 'center', flexWrap: 'wrap' }}>
                        <select 
                          value={order.status} 
                          onChange={(e) => updateStatus(order.id, e.target.value)}
                          style={{ padding: '4px', fontSize: '11px', borderRadius: '4px', border: '2px solid #e0e0e0', marginBottom: '4px' }}
                        >
                          <option value="pending">⏳ Pending</option>
                          <option value="picking">📦 Picking</option>
                          <option value="packing">📦 Packing</option>
                          <option value="shipped">🚚 Shipped</option>
                          <option value="delivered">✅ Delivered</option>
                          <option value="cancelled">❌ Cancelled</option>
                        </select>
                        <div style={{ display: 'flex', gap: '3px' }}>
                          <button 
                            onClick={() => viewOrderDetails(order.id)} 
                            className="btn btn-sm"
                            style={{ background: '#17a2b8', color: 'white', padding: '3px 6px', fontSize: '11px' }}
                          >
                            📄 View
                          </button>
                          <button 
                            onClick={() => handleEditOrder(order.id)} 
                            className="btn btn-sm"
                            style={{ background: '#6c757d', color: 'white', padding: '3px 6px', fontSize: '11px' }}
                          >
                            ✏️ Edit
                          </button>
                        </div>
                      </div>
                    </td>
                    <td>
                      <button 
                        onClick={() => handleDeleteOrder(order.id)} 
                        className="btn btn-danger btn-sm"
                      >
                        🗑️ Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Order Modal */}
      {showEditForm && (
        <div className="modal-overlay" onClick={() => setShowEditForm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h2>Edit Order #{showEditForm}</h2>
            <form onSubmit={handleUpdateOrder}>
              <div className="form-row">
                <div className="form-group">
                  <label>Customer Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., John Doe, ABC Company (2-100 chars)"
                    value={editFormData.customer_name}
                    onChange={(e) => setEditFormData({ ...editFormData, customer_name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="form-group">
                  <label>Customer Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g., customer@example.com"
                    value={editFormData.customer_email}
                    onChange={(e) => setEditFormData({ ...editFormData, customer_email: e.target.value })}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Customer Phone (Optional)</label>
                  <input
                    type="tel"
                    placeholder="e.g., +1-234-567-8900 (max 20 chars)"
                    value={editFormData.customer_phone}
                    onChange={(e) => setEditFormData({ ...editFormData, customer_phone: e.target.value })}
                    maxLength={20}
                  />
                </div>
                <div className="form-group">
                  <label>Customer Address (Optional)</label>
                  <textarea
                    placeholder="Enter delivery address (max 500 chars)"
                    value={editFormData.customer_address}
                    onChange={(e) => setEditFormData({ ...editFormData, customer_address: e.target.value })}
                    rows="2"
                    maxLength={500}
                  />
                </div>
              </div>
              
              <h4 style={{ marginTop: '20px', marginBottom: '10px' }}>
                Order Items <span style={{ color: '#dc3545' }}>*</span>
              </h4>
              {editFormData.items.map((item, index) => (
                <div key={index} className="form-row" style={{ marginBottom: '10px', alignItems: 'end' }}>
                  <div className="form-group">
                    <label>Product {index + 1}</label>
                    <select
                      value={item.product_id}
                      onChange={(e) => updateEditItem(index, 'product_id', e.target.value)}
                      required
                    >
                      <option value="">Select Product</option>
                      {products.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({p.sku}) - {formatCurrency(p.price, p.currency)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Quantity</label>
                    <input
                      type="number"
                      placeholder="e.g., 5 (min: 1)"
                      value={item.quantity}
                      onChange={(e) => updateEditItem(index, 'quantity', e.target.value)}
                      required
                      min="1"
                    />
                  </div>
                  <div className="form-group" style={{ minWidth: 'auto' }}>
                    <button 
                      type="button" 
                      onClick={() => removeEditItem(index)}
                      className="btn btn-danger btn-sm"
                      disabled={editFormData.items.length === 1}
                      style={{ 
                        opacity: editFormData.items.length === 1 ? 0.5 : 1,
                        cursor: editFormData.items.length === 1 ? 'not-allowed' : 'pointer'
                      }}
                    >
                      🗑️ Remove
                    </button>
                  </div>
                </div>
              ))}
              <button type="button" onClick={addEditItem} className="btn btn-sm" style={{ marginBottom: '15px' }}>
                + Add Another Item
              </button>
              <br />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Update Order</button>
                <button type="button" onClick={() => setShowEditForm(null)} className="btn btn-danger" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Orders;
