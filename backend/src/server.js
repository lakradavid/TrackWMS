import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.js';
import warehouseRoutes from './routes/warehouses.js';
import inventoryRoutes from './routes/inventory.js';
import orderRoutes from './routes/orders.js';
import supplierRoutes from './routes/suppliers.js';
import analyticsRoutes from './routes/analytics.js';
import userRoutes from './routes/users.js';
import db from './config/database.js';
import bcrypt from 'bcryptjs';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/warehouses', warehouseRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/users', userRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'WMS API is running',
    timestamp: new Date().toISOString()
  });
});

// Create default superadmin on startup
db.get('SELECT * FROM users WHERE role = ?', ['superadmin'], (err, user) => {
  if (!user) {
    bcrypt.hash('admin123', 10, (err, hash) => {
      db.run('INSERT INTO users (username, password_hash, role) VALUES (?, ?, ?)',
        ['superadmin', hash, 'superadmin']);
      console.log('Default superadmin created: username=superadmin, password=admin123');
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
