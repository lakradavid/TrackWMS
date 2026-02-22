import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { warehouses } from '../services/api';
import LiveBackground from '../components/LiveBackground';

function Warehouses({ user, setUser }) {
  const [warehouseList, setWarehouseList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(null);
  const [formData, setFormData] = useState({ name: '', location: '', capacity: '' });
  const [editFormData, setEditFormData] = useState({ name: '', location: '', capacity: '' });

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this warehouse?')) return;
    
    try {
      await warehouses.delete(id);
      loadWarehouses();
      alert('Warehouse deleted successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete warehouse');
    }
  };

  const handleEdit = async (warehouse) => {
    setEditFormData({
      name: warehouse.name,
      location: warehouse.location,
      capacity: warehouse.capacity.toString()
    });
    setShowEditForm(warehouse.id);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...editFormData,
        capacity: parseInt(editFormData.capacity)
      };
      await warehouses.update(showEditForm, submitData);
      setShowEditForm(null);
      loadWarehouses();
      alert('Warehouse updated successfully');
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to update warehouse');
    }
  };

  useEffect(() => {
    loadWarehouses();
  }, []);

  const loadWarehouses = async () => {
    try {
      const res = await warehouses.getAll();
      setWarehouseList(res.data);
    } catch (err) {
      console.error('Failed to load warehouses');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        capacity: parseInt(formData.capacity)
      };
      await warehouses.create(submitData);
      setShowForm(false);
      setFormData({ name: '', location: '', capacity: '' });
      loadWarehouses();
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to create warehouse');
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
          <Link to="/warehouses">Warehouses</Link>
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
          <h1>Warehouse Management</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? '✕ Cancel' : '+ Add Warehouse'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h3>Add New Warehouse</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Warehouse Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., Main Warehouse, Distribution Center A (2-100 chars)"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="form-group">
                  <label>Location <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., New York, NY 10001 or 123 Main St (2-200 chars)"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    minLength={2}
                    maxLength={200}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Capacity (units) <span style={{ color: '#dc3545' }}>*</span></label>
                <input
                  type="number"
                  placeholder="e.g., 10000 (minimum: 1)"
                  value={formData.capacity}
                  onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                  required
                  min="1"
                />
                <small style={{ color: '#666', fontSize: '12px' }}>Maximum storage capacity in units</small>
              </div>
              <button type="submit" className="btn btn-primary">Create Warehouse</button>
            </form>
          </div>
        )}

        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>All Warehouses ({warehouseList.length})</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Location</th>
                <th>Capacity</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {warehouseList.length === 0 ? (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '40px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px', opacity: 0.3 }}>🏢</div>
                    <p style={{ color: '#999' }}>No warehouses yet</p>
                  </td>
                </tr>
              ) : (
                warehouseList.map(warehouse => (
                  <tr key={warehouse.id}>
                    <td><strong>#{warehouse.id}</strong></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '20px' }}>🏢</span>
                        {warehouse.name}
                      </div>
                    </td>
                    <td>📍 {warehouse.location}</td>
                    <td>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        📊 {warehouse.capacity.toLocaleString()} units
                      </span>
                    </td>
                    <td>📅 {new Date(warehouse.created_at).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button 
                          onClick={() => handleEdit(warehouse)} 
                          className="btn btn-sm"
                          style={{ background: '#6c757d', color: 'white' }}
                        >
                          ✏️ Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(warehouse.id)} 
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

      {/* Edit Warehouse Modal */}
      {showEditForm && (
        <div className="modal-overlay" onClick={() => setShowEditForm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Warehouse</h2>
            <form onSubmit={handleUpdate}>
              <div className="form-row">
                <div className="form-group">
                  <label>Warehouse Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., Main Warehouse, Distribution Center A (2-100 chars)"
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={100}
                  />
                </div>
                <div className="form-group">
                  <label>Location <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., New York, NY 10001 or 123 Main St (2-200 chars)"
                    value={editFormData.location}
                    onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                    required
                    minLength={2}
                    maxLength={200}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Capacity (units) <span style={{ color: '#dc3545' }}>*</span></label>
                <input
                  type="number"
                  placeholder="e.g., 10000 (minimum: 1)"
                  value={editFormData.capacity}
                  onChange={(e) => setEditFormData({ ...editFormData, capacity: e.target.value })}
                  required
                  min="1"
                />
                <small style={{ color: '#666', fontSize: '12px' }}>Maximum storage capacity in units</small>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Update Warehouse</button>
                <button type="button" onClick={() => setShowEditForm(null)} className="btn btn-danger" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Warehouses;
