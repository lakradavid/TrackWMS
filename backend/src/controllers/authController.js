import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from '../config/database.js';
import { registerSchema, loginSchema, validateSchema } from '../schemas/authSchema.js';

export const register = (req, res) => {
  const errors = validateSchema(req.body, registerSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { username, password, role, warehouse_id } = req.body;
  
  bcrypt.hash(password, 10, (err, hash) => {
    if (err) return res.status(500).json({ error: 'Hashing failed' });
    
    db.run(
      'INSERT INTO users (username, password_hash, role, warehouse_id) VALUES (?, ?, ?, ?)',
      [username, hash, role, warehouse_id || null],
      function(err) {
        if (err) return res.status(400).json({ error: 'User already exists' });
        res.status(201).json({ 
          id: this.lastID, 
          username, 
          role,
          message: 'User created successfully'
        });
      }
    );
  });
};

export const login = (req, res) => {
  const errors = validateSchema(req.body, loginSchema);
  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const { username, password } = req.body;
  
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err || !user) return res.status(401).json({ error: 'Invalid credentials' });
    
    bcrypt.compare(password, user.password_hash, (err, match) => {
      if (!match) return res.status(401).json({ error: 'Invalid credentials' });
      
      const token = jwt.sign(
        { 
          id: user.id, 
          username: user.username, 
          role: user.role, 
          warehouse_id: user.warehouse_id 
        },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );
      
      res.json({ 
        token, 
        user: { 
          id: user.id, 
          username: user.username, 
          role: user.role,
          warehouse_id: user.warehouse_id
        } 
      });
    });
  });
};

export const getProfile = (req, res) => {
  db.get(
    'SELECT id, username, role, warehouse_id, created_at FROM users WHERE id = ?', 
    [req.user.id], 
    (err, user) => {
      if (err || !user) return res.status(404).json({ error: 'User not found' });
      res.json(user);
    }
  );
};
