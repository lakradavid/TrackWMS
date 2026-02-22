import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { suppliers } from '../services/api';
import LiveBackground from '../components/LiveBackground';

function Suppliers({ user, setUser }) {
  const [supplierList, setSupplierList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(null);
  const [formData, setFormData] = useState({ 
    name: '', 
    contact_person: '', 
    email: '', 
    phone: '', 
    address: '' 
  });
  const [editFormData, setEditFormData] = useState({ 
    name: '', 
    contact_person: '', 
    email: '', 
    phone: '', 
    address: '' 
  });

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      const res = await suppliers.getAll();
      setSupplierList(res.data);
    } catch (err) {
      console.error('Failed to load suppliers');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await suppliers.create(formData);
      setShowForm(false);
      setFormData({ name: '', contact_person: '', email: '', phone: '', address: '' });
      loadSuppliers();
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to create supplier');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this supplier?')) return;
    
    try {
      await suppliers.delete(id);
      loadSuppliers();
      alert('Supplier deleted successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete supplier');
    }
  };

  const handleEdit = async (supplier) => {
    setEditFormData({
      name: supplier.name,
      contact_person: supplier.contact_person || '',
      email: supplier.email || '',
      phone: supplier.phone || '',
      address: supplier.address || ''
    });
    setShowEditForm(supplier.id);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await suppliers.update(showEditForm, editFormData);
      setShowEditForm(null);
      loadSuppliers();
      alert('Supplier updated successfully');
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to update supplier');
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
          <Link to="/suppliers">Suppliers</Link>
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
          <h1>Supplier Management</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? '✕ Cancel' : '+ Add Supplier'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h3>Add New Supplier</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Supplier Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., ABC Supplies Inc. (2-100 chars)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="form-group">
                  <label>Contact Person (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., John Smith (max 100 chars)"
                    value={formData.contact_person}
                    onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                    maxLength={100}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g., contact@supplier.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>Valid email format required</small>
                </div>
                <div className="form-group">
                  <label>Phone (Optional)</label>
                  <input
                    type="tel"
                    placeholder="e.g., +1-555-123-4567 (max 20 chars)"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    maxLength={20}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Address (Optional)</label>
                <textarea
                  placeholder="e.g., 123 Business St, City, State, ZIP (max 500 chars)"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows="3"
                  maxLength={500}
                />
              </div>
              <button type="submit" className="btn btn-primary">Create Supplier</button>
            </form>
          </div>
        )}

        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>All Suppliers ({supplierList.length})</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Contact Person</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {supplierList.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px', opacity: 0.3 }}>🏭</div>
                    <p style={{ color: '#999' }}>No suppliers yet</p>
                  </td>
                </tr>
              ) : (
                supplierList.map(supplier => (
                  <tr key={supplier.id}>
                    <td><strong>#{supplier.id}</strong></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '20px' }}>🏭</span>
                        {supplier.name}
                      </div>
                    </td>
                    <td>
                      {supplier.contact_person ? (
                        <span>👤 {supplier.contact_person}</span>
                      ) : '-'}
                    </td>
                    <td>
                      {supplier.email ? (
                        <span>📧 {supplier.email}</span>
                      ) : '-'}
                    </td>
                    <td>
                      {supplier.phone ? (
                        <span>📞 {supplier.phone}</span>
                      ) : '-'}
                    </td>
                    <td>
                      {supplier.address ? (
                        <span>📍 {supplier.address}</span>
                      ) : '-'}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          onClick={() => handleEdit(supplier)} 
                          className="btn btn-sm"
                          style={{ background: '#6c757d', color: 'white' }}
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(supplier.id)} 
                          className="btn btn-danger btn-sm"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Supplier Modal */}
      {showEditForm && (
        <div className="modal-overlay" onClick={() => setShowEditForm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Supplier</h2>
            <form onSubmit={handleUpdate}>
              <div className="form-row">
                <div className="form-group">
                  <label>Supplier Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., ABC Supplies Inc. (2-100 chars)"
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="form-group">
                  <label>Contact Person (Optional)</label>
                  <input
                    type="text"
                    placeholder="e.g., John Smith (max 100 chars)"
                    value={editFormData.contact_person}
                    onChange={(e) => setEditFormData({ ...editFormData, contact_person: e.target.value })}
                    maxLength={100}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g., contact@supplier.com"
                    value={editFormData.email}
                    onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Phone (Optional)</label>
                  <input
                    type="tel"
                    placeholder="e.g., +1-555-123-4567 (max 20 chars)"
                    value={editFormData.phone}
                    onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                    maxLength={20}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Address (Optional)</label>
                <textarea
                  placeholder="e.g., 123 Business St, City, State, ZIP (max 500 chars)"
                  value={editFormData.address}
                  onChange={(e) => setEditFormData({ ...editFormData, address: e.target.value })}
                  rows="3"
                  maxLength={500}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Update Supplier</button>
                <button type="button" onClick={() => setShowEditForm(null)} className="btn btn-danger" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Suppliers;
