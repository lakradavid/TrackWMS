import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { inventory, warehouses, products as productApi } from '../services/api';
import { formatCurrency } from '../utils/currency';
import LiveBackground from '../components/LiveBackground';

function Inventory({ user, setUser }) {
  const [products, setProducts] = useState([]);
  const [warehouseList, setWarehouseList] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showStockForm, setShowStockForm] = useState(null);
  const [showEditForm, setShowEditForm] = useState(null);
  const [showQualityForm, setShowQualityForm] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [productForm, setProductForm] = useState({ sku: '', name: '', description: '', price: '', currency: 'USD' });
  const [editForm, setEditForm] = useState({ sku: '', name: '', description: '', price: '', currency: 'USD' });
  const [qualityForm, setQualityForm] = useState({ quality_status: 'pending', quality_notes: '' });
  const [stockForm, setStockForm] = useState({ warehouse_id: '', quantity: '', bin_location: '' });

  useEffect(() => {
    loadInventory();
    loadWarehouses();
  }, []);

  const loadInventory = async () => {
    try {
      const res = await inventory.getAll();
      setProducts(res.data);
    } catch (err) {
      console.error('Failed to load inventory');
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

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      await inventory.createProduct(productForm);
      setShowProductForm(false);
      setProductForm({ sku: '', name: '', description: '', price: '', currency: 'USD' });
      loadInventory();
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to create product');
    }
  };

  const handleStockIn = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        product_id: parseInt(showStockForm),
        warehouse_id: parseInt(stockForm.warehouse_id),
        quantity: parseInt(stockForm.quantity),
        bin_location: stockForm.bin_location
      };
      await inventory.stockIn(submitData);
      setShowStockForm(null);
      setStockForm({ warehouse_id: '', quantity: '', bin_location: '' });
      loadInventory();
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to add stock');
    }
  };

  const handleStockOut = async (productId) => {
    const quantity = prompt('Enter quantity to remove:');
    if (!quantity) return;
    
    const warehouse_id = prompt('Enter warehouse ID:');
    if (!warehouse_id) return;

    try {
      await inventory.stockOut({ product_id: productId, warehouse_id: parseInt(warehouse_id), quantity: parseInt(quantity) });
      loadInventory();
    } catch (err) {
      alert('Failed to remove stock: ' + err.response?.data?.error);
    }
  };

  const handleEditProduct = async (productId) => {
    try {
      const res = await productApi.getById(productId);
      setEditForm(res.data);
      setShowEditForm(productId);
    } catch (err) {
      alert('Failed to load product details');
    }
  };

  const handleUpdateProduct = async (e) => {
    e.preventDefault();
    try {
      await productApi.update(showEditForm, editForm);
      setShowEditForm(null);
      loadInventory();
      alert('Product updated successfully');
    } catch (err) {
      alert(err.response?.data?.error || err.response?.data?.errors?.join(', ') || 'Failed to update product');
    }
  };

  const handleQualityCheck = async (productId) => {
    setQualityForm({ quality_status: 'pending', quality_notes: '' });
    setShowQualityForm(productId);
  };

  const handleUpdateQuality = async (e) => {
    e.preventDefault();
    try {
      await productApi.updateQuality(showQualityForm, qualityForm);
      setShowQualityForm(null);
      loadInventory();
      alert('Quality check updated successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to update quality check');
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product? This will also remove all related stock and transaction records.')) {
      return;
    }
    
    try {
      await productApi.delete(productId);
      loadInventory();
      alert('Product deleted successfully');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to delete product');
    }
  };

  const getQualityBadgeColor = (status) => {
    switch (status) {
      case 'passed': return 'badge-delivered';
      case 'failed': return 'badge-cancelled';
      case 'needs_inspection': return 'badge-pending';
      default: return 'badge-processing';
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const filteredProducts = products.filter(p => 
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.sku?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h1>Inventory Management</h1>
          {(user.role === 'superadmin' || user.role === 'admin') && (
            <button onClick={() => setShowProductForm(!showProductForm)} className="btn btn-primary">
              {showProductForm ? '✕ Cancel' : '+ Add Product'}
            </button>
          )}
        </div>

        {showProductForm && (
          <div className="card">
            <h3>Add New Product</h3>
            <form onSubmit={handleProductSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>SKU <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., PROD-001, ABC123 (2-50 chars)"
                    value={productForm.sku}
                    onChange={(e) => setProductForm({ ...productForm, sku: e.target.value })}
                    required
                    minLength={2}
                    maxLength={50}
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>Unique product identifier</small>
                </div>
                <div className="form-group">
                  <label>Product Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., Laptop Dell XPS 15 (2-200 chars)"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={200}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="number"
                    placeholder="e.g., 999.99 (minimum: 0)"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                  />
                  <small style={{ color: '#666', fontSize: '12px' }}>Price amount</small>
                </div>
                <div className="form-group">
                  <label>Currency <span style={{ color: '#dc3545' }}>*</span></label>
                  <select
                    value={productForm.currency}
                    onChange={(e) => setProductForm({ ...productForm, currency: e.target.value })}
                    required
                  >
                    <option value="USD">🇺🇸 USD - US Dollar ($)</option>
                    <option value="INR">🇮🇳 INR - Indian Rupee (₹)</option>
                  </select>
                  <small style={{ color: '#666', fontSize: '12px' }}>Select currency for pricing</small>
                </div>
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <textarea
                  placeholder="Enter product description (max 1000 chars)"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  rows="3"
                  maxLength={1000}
                />
              </div>
              <button type="submit" className="btn btn-primary">Create Product</button>
            </form>
          </div>
        )}

        <div className="card">
          <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Products ({filteredProducts.length})</h3>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <input
                type="text"
                className="search-box"
                placeholder="🔍 Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <div style={{ fontSize: '12px', color: '#666' }}>
                💡 Supports USD ($) and INR (₹)
              </div>
            </div>
          </div>
          <table>
            <thead>
              <tr>
                <th>SKU</th>
                <th>Name</th>
                <th>Description</th>
                <th>Price</th>
                <th>Quality</th>
                <th>Quantity</th>
                <th>Bin Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: 'center', padding: '40px' }}>
                    <div style={{ fontSize: '48px', marginBottom: '10px', opacity: 0.3 }}>📦</div>
                    <p style={{ color: '#999' }}>No products found</p>
                  </td>
                </tr>
              ) : (
                filteredProducts.map(product => (
                  <tr key={product.id}>
                    <td><strong>{product.sku}</strong></td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '20px' }}>📦</span>
                        {product.name}
                      </div>
                    </td>
                    <td>{product.description}</td>
                    <td>
                      <span style={{ fontWeight: 'bold', color: '#28a745' }}>
                        {formatCurrency(product.price, product.currency)}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${getQualityBadgeColor(product.quality_status)}`}>
                        {product.quality_status || 'pending'}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${(product.quantity || 0) < 10 ? 'badge-cancelled' : 'badge-delivered'}`}>
                        {product.quantity || 0}
                      </span>
                    </td>
                    <td>
                      {product.bin_location ? (
                        <span>📍 {product.bin_location}</span>
                      ) : '-'}
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button onClick={() => setShowStockForm(product.id)} className="btn btn-success btn-sm">
                          ➕ Stock In
                        </button>
                        <button onClick={() => handleStockOut(product.id)} className="btn btn-warning btn-sm">
                          ➖ Stock Out
                        </button>
                        <button onClick={() => handleQualityCheck(product.id)} className="btn btn-sm" style={{ background: '#17a2b8', color: 'white' }}>
                          🔍 Quality
                        </button>
                        {(user.role === 'superadmin' || user.role === 'admin') && (
                          <>
                            <button onClick={() => handleEditProduct(product.id)} className="btn btn-sm" style={{ background: '#6c757d', color: 'white' }}>
                              ✏️ Edit
                            </button>
                            <button onClick={() => handleDeleteProduct(product.id)} className="btn btn-danger btn-sm">
                              🗑️ Delete
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Product Modal */}
      {showEditForm && (
        <div className="modal-overlay" onClick={() => setShowEditForm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Edit Product</h2>
            <form onSubmit={handleUpdateProduct}>
              <div className="form-row">
                <div className="form-group">
                  <label>SKU <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., PROD-001, ABC123 (2-50 chars)"
                    value={editForm.sku}
                    onChange={(e) => setEditForm({ ...editForm, sku: e.target.value })}
                    required
                    minLength={2}
                    maxLength={50}
                  />
                </div>
                <div className="form-group">
                  <label>Product Name <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="text"
                    placeholder="e.g., Laptop Dell XPS 15 (2-200 chars)"
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                    required
                    minLength={2}
                    maxLength={200}
                  />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Price <span style={{ color: '#dc3545' }}>*</span></label>
                  <input
                    type="number"
                    placeholder="e.g., 999.99 (minimum: 0)"
                    value={editForm.price}
                    onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                    required
                    min="0"
                    step="0.01"
                  />
                </div>
                <div className="form-group">
                  <label>Currency <span style={{ color: '#dc3545' }}>*</span></label>
                  <select
                    value={editForm.currency}
                    onChange={(e) => setEditForm({ ...editForm, currency: e.target.value })}
                    required
                  >
                    <option value="USD">🇺🇸 USD - US Dollar ($)</option>
                    <option value="INR">🇮🇳 INR - Indian Rupee (₹)</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <textarea
                  placeholder="Enter product description (max 1000 chars)"
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  rows="3"
                  maxLength={1000}
                />
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Update Product</button>
                <button type="button" onClick={() => setShowEditForm(null)} className="btn btn-danger" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quality Check Modal */}
      {showQualityForm && (
        <div className="modal-overlay" onClick={() => setShowQualityForm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Quality Check</h2>
            <form onSubmit={handleUpdateQuality}>
              <div className="form-group">
                <label>Quality Status <span style={{ color: '#dc3545' }}>*</span></label>
                <select
                  value={qualityForm.quality_status}
                  onChange={(e) => setQualityForm({ ...qualityForm, quality_status: e.target.value })}
                  required
                >
                  <option value="pending">⏳ Pending - Awaiting inspection</option>
                  <option value="passed">✅ Passed - Quality approved</option>
                  <option value="failed">❌ Failed - Quality rejected</option>
                  <option value="needs_inspection">🔍 Needs Inspection - Requires review</option>
                </select>
              </div>
              <div className="form-group">
                <label>Quality Notes (Optional)</label>
                <textarea
                  placeholder="Enter quality check notes, observations, or reasons for status..."
                  value={qualityForm.quality_notes}
                  onChange={(e) => setQualityForm({ ...qualityForm, quality_notes: e.target.value })}
                  rows="4"
                  maxLength={500}
                />
                <small style={{ color: '#666', fontSize: '12px' }}>Max 500 characters</small>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Update Quality Check</button>
                <button type="button" onClick={() => setShowQualityForm(null)} className="btn btn-danger" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock In Modal */}
      {showStockForm && (
        <div className="modal-overlay" onClick={() => setShowStockForm(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>Add Stock</h2>
            <form onSubmit={handleStockIn}>
              <div className="form-group">
                <label>Warehouse <span style={{ color: '#dc3545' }}>*</span></label>
                <select
                  value={stockForm.warehouse_id}
                  onChange={(e) => setStockForm({ ...stockForm, warehouse_id: e.target.value })}
                  required
                >
                  <option value="">Select warehouse...</option>
                  {warehouseList.map(warehouse => (
                    <option key={warehouse.id} value={warehouse.id}>
                      {warehouse.name} - {warehouse.location}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Quantity <span style={{ color: '#dc3545' }}>*</span></label>
                <input
                  type="number"
                  placeholder="e.g., 100 (minimum: 1)"
                  value={stockForm.quantity}
                  onChange={(e) => setStockForm({ ...stockForm, quantity: e.target.value })}
                  required
                  min="1"
                />
              </div>
              <div className="form-group">
                <label>Bin Location (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., A1-B2, Shelf-3, Zone-A (max 50 chars)"
                  value={stockForm.bin_location}
                  onChange={(e) => setStockForm({ ...stockForm, bin_location: e.target.value })}
                  maxLength={50}
                />
                <small style={{ color: '#666', fontSize: '12px' }}>Physical location in warehouse</small>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Add Stock</button>
                <button type="button" onClick={() => setShowStockForm(null)} className="btn btn-danger" style={{ flex: 1 }}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Inventory;
