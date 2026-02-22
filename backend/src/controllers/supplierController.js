import db from '../config/database.js';
import { createSupplierSchema } from '../schemas/supplierSchema.js';
import { validateSchema } from '../schemas/authSchema.js';

export const createSupplier = (req, res) => {
  const errors = validateSchema(req.body, createSupplierSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { name, contact_person, email, phone, address } = req.body;
  
  db.run(
    'INSERT INTO suppliers (name, contact_person, email, phone, address) VALUES (?, ?, ?, ?, ?)',
    [name, contact_person || null, email || null, phone || null, address || null],
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to create supplier' });
      res.status(201).json({ 
        id: this.lastID, 
        name,
        message: 'Supplier created successfully'
      });
    }
  );
};

export const getAllSuppliers = (req, res) => {
  db.all('SELECT * FROM suppliers ORDER BY name ASC', [], (err, suppliers) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch suppliers' });
    res.json(suppliers);
  });
};

export const getSupplierById = (req, res) => {
  db.get('SELECT * FROM suppliers WHERE id = ?', [req.params.id], (err, supplier) => {
    if (err) return res.status(500).json({ error: 'Failed to fetch supplier' });
    if (!supplier) return res.status(404).json({ error: 'Supplier not found' });
    res.json(supplier);
  });
};

export const updateSupplier = (req, res) => {
  const { name, contact_person, email, phone, address } = req.body;
  
  db.run(
    'UPDATE suppliers SET name = ?, contact_person = ?, email = ?, phone = ?, address = ? WHERE id = ?',
    [name, contact_person, email, phone, address, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: 'Failed to update supplier' });
      if (this.changes === 0) return res.status(404).json({ error: 'Supplier not found' });
      res.json({ message: 'Supplier updated successfully' });
    }
  );
};

export const deleteSupplier = (req, res) => {
  db.run('DELETE FROM suppliers WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: 'Failed to delete supplier' });
    if (this.changes === 0) return res.status(404).json({ error: 'Supplier not found' });
    res.json({ message: 'Supplier deleted successfully' });
  });
};
