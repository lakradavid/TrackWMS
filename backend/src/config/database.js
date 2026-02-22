import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new sqlite3.Database(join(__dirname, '../../wms.db'));

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role TEXT CHECK(role IN ('superadmin', 'admin', 'user')) NOT NULL,
    warehouse_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS warehouses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    location TEXT NOT NULL,
    capacity INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    sku TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    price DECIMAL(10,2) DEFAULT 0.00,
    currency TEXT DEFAULT 'USD',
    quality_status TEXT CHECK(quality_status IN ('pending', 'passed', 'failed', 'needs_inspection')) DEFAULT 'pending',
    quality_notes TEXT,
    quality_checked_by INTEGER,
    quality_checked_at DATETIME,
    category_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (quality_checked_by) REFERENCES users(id)
  )`);

  // Add missing columns to existing products table
  db.run(`ALTER TABLE products ADD COLUMN price DECIMAL(10,2) DEFAULT 0.00`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding price column:', err.message);
    }
  });

  db.run(`ALTER TABLE products ADD COLUMN currency TEXT DEFAULT 'USD'`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding currency column:', err.message);
    }
  });

  db.run(`ALTER TABLE products ADD COLUMN quality_status TEXT DEFAULT 'pending'`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding quality_status column:', err.message);
    }
  });

  db.run(`ALTER TABLE products ADD COLUMN quality_notes TEXT`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding quality_notes column:', err.message);
    }
  });

  db.run(`ALTER TABLE products ADD COLUMN quality_checked_by INTEGER`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding quality_checked_by column:', err.message);
    }
  });

  db.run(`ALTER TABLE products ADD COLUMN quality_checked_at DATETIME`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding quality_checked_at column:', err.message);
    }
  });

  // Add missing columns to existing orders table
  db.run(`ALTER TABLE orders ADD COLUMN total_amount DECIMAL(10,2) DEFAULT 0.00`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding total_amount column to orders:', err.message);
    }
  });

  db.run(`ALTER TABLE orders ADD COLUMN customer_address TEXT`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding customer_address column to orders:', err.message);
    }
  });

  db.run(`ALTER TABLE orders ADD COLUMN customer_phone TEXT`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding customer_phone column to orders:', err.message);
    }
  });

  // Add missing columns to existing order_items table
  db.run(`ALTER TABLE order_items ADD COLUMN unit_price DECIMAL(10,2) DEFAULT 0.00`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding unit_price column to order_items:', err.message);
    }
  });

  db.run(`ALTER TABLE order_items ADD COLUMN total_price DECIMAL(10,2) DEFAULT 0.00`, (err) => {
    if (err && !err.message.includes('duplicate column name')) {
      console.log('Error adding total_price column to order_items:', err.message);
    }
  });

  db.run(`CREATE TABLE IF NOT EXISTS stock (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    warehouse_id INTEGER NOT NULL,
    quantity INTEGER DEFAULT 0,
    bin_location TEXT,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (warehouse_id) REFERENCES warehouses(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    type TEXT CHECK(type IN ('in', 'out')) NOT NULL,
    quantity INTEGER NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS suppliers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    contact_person TEXT,
    email TEXT,
    phone TEXT,
    address TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_email TEXT,
    status TEXT CHECK(status IN ('pending', 'picking', 'packing', 'shipped', 'delivered', 'cancelled')) DEFAULT 'pending',
    total_amount DECIMAL(10,2) DEFAULT 0.00,
    created_by INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10,2) DEFAULT 0.00,
    total_price DECIMAL(10,2) DEFAULT 0.00,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
  )`);
});

export default db;
