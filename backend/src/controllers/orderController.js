import db from '../config/database.js';
import { createOrderSchema, updateOrderStatusSchema } from '../schemas/orderSchema.js';
import { validateSchema } from '../schemas/authSchema.js';

export const createOrder = (req, res) => {
  console.log('Create order request:', req.body);
  
  // Convert items to proper format
  const data = {
    ...req.body,
    items: req.body.items?.map(item => ({
      product_id: parseInt(item.product_id),
      quantity: parseInt(item.quantity)
    }))
  };

  console.log('Processed data:', data);

  const errors = validateSchema(data, createOrderSchema);
  if (errors.length > 0) {
    console.log('Validation errors:', errors);
    return res.status(400).json({ errors });
  }

  const { customer_name, customer_email, customer_address, customer_phone, items } = data;
  
  // Validate items array
  if (!Array.isArray(items) || items.length === 0) {
    console.log('Items validation failed:', items);
    return res.status(400).json({ error: 'Items must be a non-empty array' });
  }

  for (const item of items) {
    if (!item.product_id || !item.quantity || item.quantity < 1) {
      console.log('Item validation failed:', item);
      return res.status(400).json({ error: 'Each item must have product_id and quantity >= 1' });
    }
  }

  // Get product prices and calculate total
  const productIds = items.map(item => item.product_id);
  const placeholders = productIds.map(() => '?').join(',');
  
  console.log('Fetching products:', productIds);
  
  db.all(`SELECT id, price, currency FROM products WHERE id IN (${placeholders})`, productIds, (err, products) => {
    if (err) {
      console.log('Database error fetching products:', err);
      return res.status(500).json({ error: 'Failed to fetch product prices' });
    }
    
    console.log('Found products:', products);
    
    const productInfo = {};
    products.forEach(p => {
      productInfo[p.id] = { price: parseFloat(p.price), currency: p.currency };
    });

    let totalAmount = 0;
    const orderItems = items.map(item => {
      const productData = productInfo[item.product_id] || { price: 0, currency: 'USD' };
      const unitPrice = productData.price;
      const totalPrice = unitPrice * item.quantity;
      totalAmount += totalPrice;
      return {
        ...item,
        unit_price: unitPrice,
        total_price: totalPrice,
        currency: productData.currency
      };
    });
    
    console.log('Order items calculated:', orderItems);
    console.log('Total amount:', totalAmount);
    
    db.run(
      'INSERT INTO orders (customer_name, customer_email, customer_address, customer_phone, status, total_amount, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [customer_name, customer_email || null, customer_address || null, customer_phone || null, 'pending', totalAmount, req.user.id],
      function(err) {
        if (err) {
          console.log('Database error creating order:', err);
          return res.status(500).json({ error: 'Failed to create order: ' + err.message });
        }
        
        console.log('Order created with ID:', this.lastID);
        
        const orderId = this.lastID;
        const stmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?)');
        
        orderItems.forEach(item => {
          stmt.run(orderId, item.product_id, item.quantity, item.unit_price, item.total_price);
        });
        stmt.finalize();
        
        console.log('Order created successfully');
        
        res.status(201).json({ 
          id: orderId, 
          message: 'Order created successfully',
          customer: customer_name,
          items_count: items.length,
          total_amount: totalAmount
        });
      }
    );
  });
};

export const getAllOrders = (req, res) => {
  const query = `
    SELECT o.*, u.username as created_by_name,
    GROUP_CONCAT(p.name || ' (x' || oi.quantity || ')') as items
    FROM orders o
    LEFT JOIN users u ON o.created_by = u.id
    LEFT JOIN order_items oi ON o.id = oi.order_id
    LEFT JOIN products p ON oi.product_id = p.id
    GROUP BY o.id
    ORDER BY o.created_at DESC
  `;
  
  db.all(query, [], (err, orders) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch orders' });
    res.json(orders);
  });
};

export const getOrderById = (req, res) => {
  const query = `
    SELECT o.*, u.username as created_by_name
    FROM orders o
    LEFT JOIN users u ON o.created_by = u.id
    WHERE o.id = ?
  `;
  
  db.get(query, [req.params.id], (err, order) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch order' });
    if (!order) return res.status(404).json({ error: 'Order not found' });
    
    // Get order items with product details including currency
    db.all(`
      SELECT oi.*, p.name, p.sku, p.description, p.currency 
      FROM order_items oi 
      JOIN products p ON oi.product_id = p.id 
      WHERE oi.order_id = ?
    `, [req.params.id], (err, items) => {
      order.items = items;
      res.json(order);
    });
  });
};

export const updateOrderStatus = (req, res) => {
  const errors = validateSchema(req.body, updateOrderStatusSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { status } = req.body;
  
  db.run(
    'UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
    [status, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to update order status' });
      if (this.changes === 0) return res.status(404).json({ error: 'Order not found' });
      res.json({ message: 'Order status updated successfully', status });
    }
  );
};

export const updateOrder = (req, res) => {
  console.log('Update order request:', req.body);
  console.log('Order ID:', req.params.id);
  
  // Convert items to proper format
  const data = {
    ...req.body,
    items: req.body.items?.map(item => ({
      product_id: parseInt(item.product_id),
      quantity: parseInt(item.quantity)
    }))
  };

  console.log('Processed data:', data);

  const errors = validateSchema(data, createOrderSchema);
  if (errors.length > 0) {
    console.log('Validation errors:', errors);
    return res.status(400).json({ errors });
  }

  const { customer_name, customer_email, customer_address, customer_phone, items } = data;
  
  // Validate items array
  if (!Array.isArray(items) || items.length === 0) {
    console.log('Items validation failed:', items);
    return res.status(400).json({ error: 'Items must be a non-empty array' });
  }

  for (const item of items) {
    if (!item.product_id || !item.quantity || item.quantity < 1) {
      console.log('Item validation failed:', item);
      return res.status(400).json({ error: 'Each item must have product_id and quantity >= 1' });
    }
  }

  // Get product prices and calculate total
  const productIds = items.map(item => item.product_id);
  const placeholders = productIds.map(() => '?').join(',');
  
  console.log('Fetching products:', productIds);
  
  db.all(`SELECT id, price, currency FROM products WHERE id IN (${placeholders})`, productIds, (err, products) => {
    if (err) {
      console.log('Database error fetching products:', err);
      return res.status(500).json({ error: 'Failed to fetch product prices' });
    }
    
    console.log('Found products:', products);
    
    const productInfo = {};
    products.forEach(p => {
      productInfo[p.id] = { price: parseFloat(p.price), currency: p.currency };
    });

    let totalAmount = 0;
    const orderItems = items.map(item => {
      const productData = productInfo[item.product_id] || { price: 0, currency: 'USD' };
      const unitPrice = productData.price;
      const totalPrice = unitPrice * item.quantity;
      totalAmount += totalPrice;
      return {
        ...item,
        unit_price: unitPrice,
        total_price: totalPrice,
        currency: productData.currency
      };
    });
    
    console.log('Order items calculated:', orderItems);
    console.log('Total amount:', totalAmount);
    
    // Update order
    db.run(
      'UPDATE orders SET customer_name = ?, customer_email = ?, customer_address = ?, customer_phone = ?, total_amount = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [customer_name, customer_email || null, customer_address || null, customer_phone || null, totalAmount, req.params.id],
      function(err) {
        if (err) {
          console.log('Database error updating order:', err);
          return res.status(500).json({ error: 'Failed to update order: ' + err.message });
        }
        
        if (this.changes === 0) {
          console.log('No rows updated - order not found');
          return res.status(404).json({ error: 'Order not found' });
        }
        
        console.log('Order updated, now updating items');
        
        // Delete existing order items
        db.run('DELETE FROM order_items WHERE order_id = ?', [req.params.id], (err) => {
          if (err) {
            console.log('Error deleting old order items:', err);
            return res.status(500).json({ error: 'Failed to update order items' });
          }
          
          // Insert new order items
          const stmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?)');
          
          orderItems.forEach(item => {
            stmt.run(req.params.id, item.product_id, item.quantity, item.unit_price, item.total_price);
          });
          stmt.finalize();
          
          console.log('Order updated successfully');
          
          res.json({ 
            message: 'Order updated successfully',
            customer: customer_name,
            items_count: items.length,
            total_amount: totalAmount
          });
        });
      }
    );
  });
};

export const deleteOrder = (req, res) => {
  db.run('DELETE FROM order_items WHERE order_id = ?', [req.params.id], (err) => {
    db.run('DELETE FROM orders WHERE id = ?', [req.params.id], function(err) {
      if (err) return res.status(500).json({ error: 'Failed to delete order' });
      if (this.changes === 0) return res.status(404).json({ error: 'Order not found' });
      res.json({ message: 'Order deleted successfully' });
    });
  });
};
