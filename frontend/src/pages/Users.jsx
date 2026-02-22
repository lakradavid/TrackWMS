import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auth, warehouses, users } from '../services/api';
import LiveBackground from '../components/LiveBackground';

function Users({ user, setUser }) {
  const [userList, setUserList] = useState([]);
  const [warehouseList, setWarehouseList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ 
    username: '', 
    password: '', 
    role: 'user', 
    warehouse_id: '' 
  });

  useEffect(() => {
    loadUsers();
    loadWarehouses();
  }, []);

  const loadUsers = async () => {
    try {
      console.log('Loading users...');
      const res = await users.getAll();
      console.log('Users loaded:', res.data);
      setUserList(res.data);
    } catch (err) {
      console.error('Failed to load users:', err);
      console.error('Error response:', err.response?.data);
      alert('Failed to load users: ' + (err.response?.data?.error || err.message));
    }
  };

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
        warehouse_id: formData.warehouse_id ? parseInt(formData.warehouse_id) : null
      };
      await auth.register(submitData);
      setShowForm(false);
      setFormData({ username: '', password: '', role: 'user', warehouse_id: '' });
      loadUsers();
      alert('User created successfully');
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to create user');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await users.delete(userId);
      loadUsers();
      alert('User deleted successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete user');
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
          <Link to="/users">Users</Link>
        </div>
        <div className="user-info">
          <span>{user.username}</span>
          <span className={`badge badge-${user.role}`}>{user.role}</span>
          <button onClick={handleLogout} className="btn btn-danger btn-sm">Logout</button>
        </div>
      </nav>

      <div className="container">
        <div className="page-header">
          <h1>User Management</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
            {showForm ? '✕ Cancel' : '+ Add User'}
          </button>
        </div>

        {showForm && (
          <div className="card">
            <h3>Create New User</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Username <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., john_doe (3-50 chars, alphanumeric + underscore)"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                    required
                    minLength={3}
                    maxLength={50}
                    pattern="[a-zA-Z0-9_]+"
                    title="Only letters, numbers, and underscores allowed"
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>Only letters, numbers, and underscores</small>
                </div>
                <div className="form-group">
                  <label>Password <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="password"
                    placeholder="Minimum 6 characters"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    minLength={6}
                    maxLength={100}
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>At least 6 characters</small>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Role <span style={{ color: '#dc3545' }}>*</span></label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    required
                  >
                    <option value="user">User - Basic operations</option>
                    <option value="admin">Admin - Manage inventory & orders</option>
                    <option value="superadmin">Super Admin - Full access</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Warehouse (Optional)</label>
                  <select
                    value={formData.warehouse_id}
                    onChange={(e) => setFormData({ ...formData, warehouse_id: e.target.value })}
                  >
                    <option value="">All Warehouses</option>
                    {warehouseList.map(w => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                  <small style={{ color: '#666', fontSize: '12px' }}>Assign to specific warehouse or leave for all</small>
                </div>
              </div>
              <button type="submit" className="btn btn-primary">Create User</button>
            </form>
          </div>
        )}

        <div className="card">
          <h3 style={{ marginBottom: '20px' }}>All Users ({userList.length})</h3>
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Username</th>
                <th>Role</th>
                <th>Warehouse</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {userList.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px', opacity: 0.3 }}>👥</div>
                    <p style={{ color: '#999' }}>No users yet</p>
                  </td>
                </tr>
              ) : (
                userList.map(u => (
                  <tr key={u.id}>
                    <td><strong>#{u.id}</strong></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '20px' }}>👤</span>
                        {u.username}
                      </div>
                    </td>
                    <td>
                      <span className={`badge badge-${u.role}`}>{u.role}</span>
                    </td>
                    <td>{u.warehouse_id ? `Warehouse #${u.warehouse_id}` : 'All'}</td>
                    <td>📅 {new Date(u.created_at).toLocaleDateString()}</td>
                    <td>
                      <button 
                        onClick={() => handleDelete(u.id)} 
                        className="btn btn-danger btn-sm"
                        disabled={u.id === user.id}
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
    </div>
  );
}

export default Users;
