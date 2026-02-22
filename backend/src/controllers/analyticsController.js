import db from '../config/database.js';

export const getGlobalAnalytics = (req, res) => {
  const stats = {};
  
  db.get('SELECT COUNT(*) as count FROM warehouses', [], (err, result) => {
    stats.totalWarehouses = result.count;
    
    db.get('SELECT COUNT(*) as count FROM products', [], (err, result) => {
      stats.totalProducts = result.count;
      
      db.get('SELECT SUM(quantity) as total FROM stock', [], (err, result) => {
        stats.totalStock = result.total || 0;
        
        db.get('SELECT COUNT(*) as count FROM orders', [], (err, result) => {
          stats.totalOrders = result.count;
          
          db.get('SELECT COUNT(*) as count FROM stock WHERE quantity < 10', [], (err, result) => {
            stats.lowStockItems = result.count;
            
            db.get('SELECT COUNT(*) as count FROM suppliers', [], (err, result) => {
              stats.totalSuppliers = result.count;
              
              db.get('SELECT COUNT(*) as count FROM users', [], (err, result) => {
                stats.totalUsers = result.count;
                res.json(stats);
              });
            });
          });
        });
      });
    });
  });
};

export const getWarehouseAnalytics = (req, res) => {
  const warehouseId = req.params.id;
  const stats = {};
  
  db.get('SELECT * FROM warehouses WHERE id = ?', [warehouseId], (err, warehouse) => {
    if (!warehouse) return res.status(404).json({ error: 'Warehouse not found' });
    
    stats.warehouse = warehouse;
    
    db.get('SELECT COUNT(*) as count FROM stock WHERE warehouse_id = ?', [warehouseId], (err, result) => {
      stats.totalProducts = result.count;
      
      db.get('SELECT SUM(quantity) as total FROM stock WHERE warehouse_id = ?', [warehouseId], (err, result) => {
        stats.totalStock = result.total || 0;
        
        db.get('SELECT COUNT(*) as count FROM stock WHERE warehouse_id = ? AND quantity < 10', [warehouseId], (err, result) => {
          stats.lowStockItems = result.count;
          
          // Calculate capacity utilization
          if (warehouse.capacity > 0) {
            stats.utilizationPercent = ((stats.totalStock / warehouse.capacity) * 100).toFixed(2);
          }
          
          res.json(stats);
        });
      });
    });
  });
};

export const getTransactions = (req, res) => {
  const limit = parseInt(req.query.limit) || 100;
  
  const query = `
    SELECT t.*, p.name as product_name, p.sku, u.username
    FROM transactions t
    JOIN products p ON t.product_id = p.id
    JOIN users u ON t.user_id = u.id
    ORDER BY t.timestamp DESC
    LIMIT ?
  `;
  
  db.all(query, [limit], (err, transactions) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch transactions' });
    res.json(transactions);
  });
};

export const getOrderStatistics = (req, res) => {
  const stats = {};
  
  db.get('SELECT COUNT(*) as total FROM orders', [], (err, result) => {
    stats.totalOrders = result.total;
    
    db.get('SELECT COUNT(*) as count FROM orders WHERE status = ?', ['pending'], (err, result) => {
      stats.pendingOrders = result.count;
      
      db.get('SELECT COUNT(*) as count FROM orders WHERE status = ?', ['delivered'], (err, result) => {
        stats.deliveredOrders = result.count;
        
        db.get('SELECT COUNT(*) as count FROM orders WHERE status = ?', ['cancelled'], (err, result) => {
          stats.cancelledOrders = result.count;
          
          // Calculate fulfillment rate
          if (stats.totalOrders > 0) {
            stats.fulfillmentRate = ((stats.deliveredOrders / stats.totalOrders) * 100).toFixed(2);
          }
          
          res.json(stats);
        });
      });
    });
  });
};
