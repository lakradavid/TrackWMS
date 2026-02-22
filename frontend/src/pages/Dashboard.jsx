import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analytics } from '../services/api';
import LiveBackground from '../components/LiveBackground';

function Dashboard({ user, setUser }) {
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      if (user.role === 'superadmin') {
        const res = await analytics.getGlobal();
        setStats(res.data);
      }
      const txRes = await analytics.getTransactions();
      setTransactions(txRes.data.slice(0, 10));
    } catch (err) {
      console.error('Failed to load dashboard');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative' }}>
      {/* Live Animated Background */}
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
          <h1>Dashboard</h1>
        </div>
        
        {stats && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }}>
            <div className="stat-card">
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>🏢</div>
              <h3>Total Warehouses</h3>
              <div className="stat-value">{stats.totalWarehouses}</div>
            </div>
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>📦</div>
              <h3>Total Products</h3>
              <div className="stat-value">{stats.totalProducts}</div>
            </div>
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>📊</div>
              <h3>Total Stock</h3>
              <div className="stat-value">{stats.totalStock}</div>
            </div>
            <div className="stat-card" style={{ background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>🛒</div>
              <h3>Total Orders</h3>
              <div className="stat-value">{stats.totalOrders}</div>
            </div>
            <div className="stat-card" style={{ background: stats.lowStockItems > 0 ? 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
              <div style={{ fontSize: '32px', marginBottom: '10px' }}>⚠️</div>
              <h3>Low Stock Alerts</h3>
              <div className="stat-value">{stats.lowStockItems}</div>
            </div>
          </div>
        )}

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <span style={{ fontSize: '24px' }}>📋</span>
            <h2 style={{ margin: 0 }}>Recent Transactions</h2>
          </div>
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Product</th>
                <th>SKU</th>
                <th>Type</th>
                <th>Quantity</th>
                <th>User</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map(tx => (
                <tr key={tx.id}>
                  <td>{new Date(tx.timestamp).toLocaleString()}</td>
                  <td>{tx.product_name}</td>
                  <td>{tx.sku}</td>
                  <td>
                    <span className={`badge ${tx.type === 'in' ? 'badge-delivered' : 'badge-cancelled'}`}>
                      {tx.type === 'in' ? 'Stock In' : 'Stock Out'}
                    </span>
                  </td>
                  <td>{tx.quantity}</td>
                  <td>{tx.username}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
