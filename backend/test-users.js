import sqlite3 from 'sqlite3';

const db = new sqlite3.Database('./wms.db');

console.log('Checking users in database...\n');

db.all('SELECT id, username, role, warehouse_id, created_at FROM users', [], (err, rows) => {
  if (err) {
    console.error('Error:', err);
  } else {
    console.log('Total users found:', rows.length);
    console.log('\nUsers:');
    rows.forEach(user => {
      console.log(`- ID: ${user.id}, Username: ${user.username}, Role: ${user.role}, Warehouse: ${user.warehouse_id || 'All'}`);
    });
  }
  db.close();
});
