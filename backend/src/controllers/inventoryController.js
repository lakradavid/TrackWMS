import db from '../config/database.js';
import { createProductSchema, stockInSchema, stockOutSchema } from '../schemas/productSchema.js';
import { validateSchema } from '../schemas/authSchema.js';

export const createProduct = (req, res) => {
  // Convert price to number and set default currency
  const data = {
    ...req.body,
    price: parseFloat(req.body.price) || 0,
    currency: req.body.currency || 'USD'
  };

  const errors = validateSchema(data, createProductSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { sku, name, description, price, currency, category_id } = data;
  
  db.run(
    'INSERT INTO products (sku, name, description, price, currency, category_id) VALUES (?, ?, ?, ?, ?, ?)',
    [sku.toUpperCase(), name, description || null, price, currency, category_id || null],
    function(err) {
      if (err) return res.status(400).json({ error: 'Product with this SKU already exists' });
      res.status(201).json({ 
        id: this.lastID, 
        sku: sku.toUpperCase(), 
        name,
        price,
        currency,
        message: 'Product created successfully'
      });
    }
  );
};

export const getAllProducts = (req, res) => {
  const query = `
    SELECT p.*, s.quantity, s.bin_location, s.warehouse_id 
    FROM products p 
    LEFT JOIN stock s ON p.id = s.product_id
    ORDER BY p.created_at DESC
  `;
  
  db.all(query, [], (err, products) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch inventory' });
    res.json(products);
  });
};

export const stockIn = (req, res) => {
  // Convert to proper types
  const data = {
    ...req.body,
    product_id: parseInt(req.body.product_id),
    warehouse_id: parseInt(req.body.warehouse_id),
    quantity: parseInt(req.body.quantity)
  };

  const errors = validateSchema(data, stockInSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { product_id, warehouse_id, quantity, bin_location } = data;
  
  // Check if product exists
  db.get('SELECT * FROM products WHERE id = ?', [product_id], (err, product) => {
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    // Check if warehouse exists
    db.get('SELECT * FROM warehouses WHERE id = ?', [warehouse_id], (err, warehouse) => {
      if (!warehouse) return res.status(404).json({ error: 'Warehouse not found' });
      
      // Check if stock record exists
      db.get('SELECT * FROM stock WHERE product_id = ? AND warehouse_id = ?', 
        [product_id, warehouse_id], (err, stock) => {
        
        if (stock) {
          // Update existing stock
          db.run(
            'UPDATE stock SET quantity = quantity + ?, bin_location = COALESCE(?, bin_location) WHERE product_id = ? AND warehouse_id = ?',
            [quantity, bin_location, product_id, warehouse_id]
          );
        } else {
          // Create new stock record
          db.run(
            'INSERT INTO stock (product_id, warehouse_id, quantity, bin_location) VALUES (?, ?, ?, ?)',
            [product_id, warehouse_id, quantity, bin_location || null]
          );
        }
        
        // Log transaction
        db.run(
          'INSERT INTO transactions (product_id, user_id, type, quantity) VALUES (?, ?, ?, ?)',
          [product_id, req.user.id, 'in', quantity]
        );
        
        res.json({ 
          message: 'Stock added successfully',
          product: product.name,
          quantity,
          warehouse: warehouse.name
        });
      });
    });
  });
};

export const stockOut = (req, res) => {
  // Convert to proper types
  const data = {
    ...req.body,
    product_id: parseInt(req.body.product_id),
    warehouse_id: parseInt(req.body.warehouse_id),
    quantity: parseInt(req.body.quantity)
  };

  const errors = validateSchema(data, stockOutSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { product_id, warehouse_id, quantity } = data;
  
  db.run(
    'UPDATE stock SET quantity = quantity - ? WHERE product_id = ? AND warehouse_id = ? AND quantity >= ?',
    [quantity, product_id, warehouse_id, quantity], 
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to update stock' });
      if (this.changes === 0) return res.status(400).json({ error: 'Insufficient stock or invalid product/warehouse' });
      
      // Log transaction
      db.run(
        'INSERT INTO transactions (product_id, user_id, type, quantity) VALUES (?, ?, ?, ?)',
        [product_id, req.user.id, 'out', quantity]
      );
      
      res.json({ message: 'Stock removed successfully' });
    }
  );
};

export const updateProduct = (req, res) => {
  console.log('Update product request:', req.body);
  console.log('Product ID:', req.params.id);
  
  // Convert price to number and validate currency
  const data = {
    ...req.body,
    price: req.body.price !== undefined ? parseFloat(req.body.price) : 0,
    currency: req.body.currency || 'USD'
  };

  console.log('Processed data:', data);

  const errors = validateSchema(data, createProductSchema);
  if (errors.length > 0) {
    console.log('Validation errors:', errors);
    return res.status(400).json({ errors });
  }

  const { sku, name, description, price, currency, category_id } = data;
  
  db.run(
    'UPDATE products SET sku = ?, name = ?, description = ?, price = ?, currency = ?, category_id = ? WHERE id = ?',
    [sku.toUpperCase(), name, description || null, price, currency, category_id || null, req.params.id],
    function(err) {
      if (err) {
        console.log('Database error:', err);
        if (err.message.includes('UNIQUE constraint failed')) {
          return res.status(400).json({ error: 'SKU already exists' });
        }
        return res.status(500).json({ error: 'Failed to update product: ' + err.message });
      }
      if (this.changes === 0) {
        console.log('No rows updated - product not found');
        return res.status(404).json({ error: 'Product not found' });
      }
      console.log('Product updated successfully');
      res.json({ message: 'Product updated successfully' });
    }
  );
};

export const updateQualityCheck = (req, res) => {
  const { quality_status, quality_notes } = req.body;
  
  if (!['pending', 'passed', 'failed', 'needs_inspection'].includes(quality_status)) {
    return res.status(400).json({ error: 'Invalid quality status' });
  }

  db.run(
    'UPDATE products SET quality_status = ?, quality_notes = ?, quality_checked_by = ?, quality_checked_at = CURRENT_TIMESTAMP WHERE id = ?',
    [quality_status, quality_notes || null, req.user.id, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to update quality check' });
      if (this.changes === 0) return res.status(404).json({ error: 'Product not found' });
      res.json({ message: 'Quality check updated successfully' });
    }
  );
};

export const getProductById = (req, res) => {
  const productId = req.params.id;
  
  db.get('SELECT * FROM products WHERE id = ?', [productId], (err, product) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch product' });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  });
};

export const getLowStock = (req, res) => {
  const threshold = req.query.threshold || 10;
  
  const query = `
    SELECT p.*, s.quantity, s.bin_location, w.name as warehouse_name
    FROM products p 
    LEFT JOIN stock s ON p.id = s.product_id
    LEFT JOIN warehouses w ON s.warehouse_id = w.id
    WHERE s.quantity < ? OR s.quantity IS NULL
    ORDER BY s.quantity ASC
  `;
  
  db.all(query, [threshold], (err, products) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch low stock items' });
    res.json(products);
  });
};
