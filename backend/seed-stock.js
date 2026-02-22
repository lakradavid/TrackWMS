import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new sqlite3.Database(join(__dirname, 'wms.db'));

console.log('📦 Adding stock to warehouses...\n');

// Get all products and warehouses
db.all('SELECT id, sku, name FROM products', [], (err, products) => {
  if (err || !products.length) {
    console.log('❌ No products found');
    db.close();
    return;
  }

  db.all('SELECT id, name FROM warehouses', [], (err, warehouses) => {
    if (err || !warehouses.length) {
      console.log('❌ No warehouses found');
      db.close();
      return;
    }

    let stockCount = 0;
    const binLocations = ['A1-B2', 'A2-C3', 'B1-D4', 'C2-E5', 'D3-F6', 'E4-G7', 'F5-H8', 'G6-I9'];

    // Add stock for each product in random warehouses
    products.forEach((product, pIndex) => {
      // Each product will be in 2-4 warehouses
      const numWarehouses = Math.floor(Math.random() * 3) + 2;
      const selectedWarehouses = [];
      
      while (selectedWarehouses.length < numWarehouses) {
        const randomWarehouse = warehouses[Math.floor(Math.random() * warehouses.length)];
        if (!selectedWarehouses.find(w => w.id === randomWarehouse.id)) {
          selectedWarehouses.push(randomWarehouse);
        }
      }

      selectedWarehouses.forEach((warehouse, wIndex) => {
        const quantity = Math.floor(Math.random() * 100) + 10; // 10-110 units
        const binLocation = binLocations[Math.floor(Math.random() * binLocations.length)];

        db.run(
          'INSERT OR IGNORE INTO stock (product_id, warehouse_id, quantity, bin_location) VALUES (?, ?, ?, ?)',
          [product.id, warehouse.id, quantity, binLocation],
          function(err) {
            if (!err && this.changes > 0) {
              console.log(`✅ ${product.name.substring(0, 30)}... → ${warehouse.name} (${quantity} units at ${binLocation})`);
              stockCount++;
            }
          }
        );
      });
    });

    setTimeout(() => {
      console.log(`\n✅ Added stock entries for products across warehouses`);
      db.close();
    }, 2000);
  });
});
