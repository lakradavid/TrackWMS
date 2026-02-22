import db from '../config/database.js';
import { createWarehouseSchema } from '../schemas/warehouseSchema.js';
import { validateSchema } from '../schemas/authSchema.js';

export const createWarehouse = (req, res) => {
  // Convert capacity to number
  const data = {
    ...req.body,
    capacity: parseInt(req.body.capacity)
  };

  const errors = validateSchema(data, createWarehouseSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, location, capacity } = data;
  
  db.run(
    'INSERT INTO warehouses (name, location, capacity) VALUES (?, ?, ?)',
    [name, location, capacity],
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to create warehouse' });
      res.status(201).json({ 
        id: this.lastID, 
        name, 
        location, 
        capacity,
        message: 'Warehouse created successfully'
      });
    }
  );
};

export const getAllWarehouses = (req, res) => {
  db.all('SELECT * FROM warehouses ORDER BY created_at DESC', [], (err, warehouses) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch warehouses' });
    res.json(warehouses);
  });
};

export const getWarehouseById = (req, res) => {
  db.get('SELECT * FROM warehouses WHERE id = ?', [req.params.id], (err, warehouse) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch warehouse' });
    if (!warehouse) return res.status(404).json({ error: 'Warehouse not found' });
    res.json(warehouse);
  });
};

export const updateWarehouse = (req, res) => {
  const { name, location, capacity } = req.body;
  
  db.run(
    'UPDATE warehouses SET name = ?, location = ?, capacity = ? WHERE id = ?',
    [name, location, capacity, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to update warehouse' });
      if (this.changes === 0) return res.status(404).json({ error: 'Warehouse not found' });
      res.json({ message: 'Warehouse updated successfully' });
    }
  );
};

export const deleteWarehouse = (req, res) => {
  db.run('DELETE FROM warehouses WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: 'Failed to delete warehouse' });
    if (this.changes === 0) return res.status(404).json({ error: 'Warehouse not found' });
    res.json({ message: 'Warehouse deleted successfully' });
  });
};
