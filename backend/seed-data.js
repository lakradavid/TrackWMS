import sqlite3 from 'sqlite3';
import bcrypt from 'bcryptjs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new sqlite3.Database(join(__dirname, 'wms.db'));

// Sample data with Indian and Foreign names
const sampleWarehouses = [
  { name: 'Mumbai Central Warehouse', location: 'Andheri East, Mumbai, Maharashtra 400069', capacity: 50000 },
  { name: 'Delhi NCR Distribution Center', location: 'Sector 18, Gurugram, Haryana 122015', capacity: 75000 },
  { name: 'Bangalore Tech Hub', location: 'Whitefield, Bangalore, Karnataka 560066', capacity: 40000 },
  { name: 'Los Angeles Fulfillment Center', location: '1234 Harbor Blvd, Los Angeles, CA 90001', capacity: 100000 },
  { name: 'New York Distribution Hub', location: '567 Industrial Ave, Brooklyn, NY 11201', capacity: 85000 },
  { name: 'Chennai Logistics Park', location: 'Sriperumbudur, Chennai, Tamil Nadu 602105', capacity: 45000 },
  { name: 'London Storage Facility', location: '89 Warehouse Road, London E14 9SH, UK', capacity: 60000 },
  { name: 'Pune Industrial Complex', location: 'Hinjewadi Phase 2, Pune, Maharashtra 411057', capacity: 35000 }
];

const sampleSuppliers = [
  { 
    name: 'TechVision Electronics Pvt Ltd', 
    contact_person: 'Rajesh Kumar', 
    email: 'rajesh.kumar@techvision.in', 
    phone: '+91-98765-43210',
    address: 'Plot 45, Electronic City, Bangalore 560100'
  },
  { 
    name: 'Global Tech Distributors Inc', 
    contact_person: 'Michael Johnson', 
    email: 'mjohnson@globaltechdist.com', 
    phone: '+1-555-0123',
    address: '789 Tech Park Drive, San Jose, CA 95110'
  },
  { 
    name: 'Sharma Electronics & Co', 
    contact_person: 'Priya Sharma', 
    email: 'priya@sharmaelectronics.com', 
    phone: '+91-22-4567-8900',
    address: '12/A, Nehru Place, New Delhi 110019'
  },
  { 
    name: 'Pacific Imports Ltd', 
    contact_person: 'David Chen', 
    email: 'dchen@pacificimports.com', 
    phone: '+1-415-555-0199',
    address: '456 Harbor View, San Francisco, CA 94102'
  },
  { 
    name: 'Mumbai Mobile Mart', 
    contact_person: 'Amit Patel', 
    email: 'amit.patel@mmmobile.in', 
    phone: '+91-98200-12345',
    address: 'Shop 23, Linking Road, Bandra West, Mumbai 400050'
  },
  { 
    name: 'Euro Electronics GmbH', 
    contact_person: 'Hans Mueller', 
    email: 'h.mueller@euroelec.de', 
    phone: '+49-30-555-0188',
    address: 'Industriestraße 45, 10115 Berlin, Germany'
  },
  { 
    name: 'Chennai Computer Supplies', 
    contact_person: 'Lakshmi Venkatesh', 
    email: 'lakshmi@chennaicomp.in', 
    phone: '+91-44-2345-6789',
    address: 'T Nagar, Chennai, Tamil Nadu 600017'
  },
  { 
    name: 'American Tech Solutions', 
    contact_person: 'Sarah Williams', 
    email: 'swilliams@amtechsol.com', 
    phone: '+1-212-555-0177',
    address: '890 Broadway, New York, NY 10003'
  }
];

const sampleUsers = [
  { username: 'rajesh.admin', password: 'admin123', role: 'admin', warehouse_id: 1 },
  { username: 'priya.user', password: 'user123', role: 'user', warehouse_id: 1 },
  { username: 'michael.admin', password: 'admin123', role: 'admin', warehouse_id: 4 },
  { username: 'sarah.user', password: 'user123', role: 'user', warehouse_id: 5 },
  { username: 'amit.manager', password: 'admin123', role: 'admin', warehouse_id: 3 },
  { username: 'lakshmi.staff', password: 'user123', role: 'user', warehouse_id: 6 },
  { username: 'david.supervisor', password: 'admin123', role: 'admin', warehouse_id: 7 },
  { username: 'ananya.operator', password: 'user123', role: 'user', warehouse_id: 2 }
];

const sampleProducts = [
  // Indian Priced Products (INR)
  {
    sku: 'PHONE-IP15PM-256',
    name: 'iPhone 15 Pro Max',
    description: 'Apple iPhone 15 Pro Max - 256GB, A17 Pro chip, 6.7" Super Retina XDR display, Titanium design, 48MP main camera, 5x optical zoom. Color: Natural Titanium. Weight: 221g. Dimensions: 159.9 x 76.7 x 8.25mm. 5G enabled.',
    price: 159900.00,
    currency: 'INR'
  },
  {
    sku: 'PHONE-S24U-512',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Samsung Galaxy S24 Ultra - 512GB, Snapdragon 8 Gen 3, 6.8" Dynamic AMOLED 2X display, 200MP camera, S Pen included, 5000mAh battery. Color: Titanium Gray. Weight: 232g. Dimensions: 162.3 x 79.0 x 8.6mm. IP68 water resistant.',
    price: 134999.00,
    currency: 'INR'
  },
  {
    sku: 'LAP-MBP16-M3P',
    name: 'MacBook Pro 16" M3 Pro',
    description: 'Apple MacBook Pro 16" - M3 Pro chip (12-core CPU, 18-core GPU), 36GB unified memory, 512GB SSD, Liquid Retina XDR display, 22-hour battery life. Color: Space Black. Weight: 2.15kg. Dimensions: 35.57 x 24.81 x 1.68cm.',
    price: 249900.00,
    currency: 'INR'
  },
  {
    sku: 'LAP-LEGION-7I',
    name: 'Lenovo Legion 7i Gen 8',
    description: 'Lenovo Legion 7i - Intel Core i9-13900HX, NVIDIA RTX 4080 12GB, 32GB DDR5 RAM, 2TB PCIe SSD, 16" WQXGA 240Hz display, RGB keyboard. Color: Storm Grey. Weight: 2.5kg. Advanced cooling system with vapor chamber.',
    price: 279999.00,
    currency: 'INR'
  },
  {
    sku: 'TAB-IPADP13-512',
    name: 'iPad Pro 13" M4',
    description: 'Apple iPad Pro 13" - M4 chip, 512GB storage, 13" Ultra Retina XDR display, ProMotion 120Hz, Face ID, Apple Pencil Pro support. Color: Space Black. Weight: 579g. Thickness: 5.1mm. Nano-texture glass option.',
    price: 149900.00,
    currency: 'INR'
  },
  {
    sku: 'WATCH-AW-S9-45',
    name: 'Apple Watch Series 9 45mm',
    description: 'Apple Watch Series 9 - S9 SiP chip, 45mm case, Always-On Retina display, Blood oxygen sensor, ECG app, Crash detection, Water resistant 50m. Color: Midnight Aluminum. Weight: 38.7g. GPS + Cellular.',
    price: 49900.00,
    currency: 'INR'
  },
  {
    sku: 'AUDIO-SONY-XM5',
    name: 'Sony WH-1000XM5',
    description: 'Sony WH-1000XM5 - Industry-leading noise cancellation, 30-hour battery, LDAC audio, 8 microphones for crystal clear calls, Multipoint connection. Color: Black. Weight: 250g. Foldable design with premium case.',
    price: 29990.00,
    currency: 'INR'
  },
  {
    sku: 'GAME-PS5-SLIM',
    name: 'PlayStation 5 Slim',
    description: 'Sony PlayStation 5 Slim - 1TB SSD, 4K gaming up to 120fps, Ray tracing, 3D audio, DualSense wireless controller included. Color: White. Weight: 3.2kg. Dimensions: 358 x 96 x 216mm. Disc version.',
    price: 54990.00,
    currency: 'INR'
  },
  {
    sku: 'MON-LG-27GP950',
    name: 'LG UltraGear 27" 4K Gaming',
    description: 'LG 27GP950 - 27" 4K UHD (3840x2160), 144Hz Nano IPS, 1ms response, HDMI 2.1, DisplayPort 1.4, HDR600, G-SYNC compatible. Color: Black. Weight: 6.4kg. VESA mount compatible. RGB lighting.',
    price: 79900.00,
    currency: 'INR'
  },
  {
    sku: 'PHONE-OP12P-256',
    name: 'OnePlus 12 Pro',
    description: 'OnePlus 12 Pro - 256GB, Snapdragon 8 Gen 3, 6.82" AMOLED display, 120Hz refresh rate, 5400mAh battery, 100W fast charging. Color: Flowy Emerald. Weight: 220g. Hasselblad camera system with 50MP main sensor.',
    price: 64999.00,
    currency: 'INR'
  },

  // US Priced Products (USD)
  {
    sku: 'PHONE-P8P-256',
    name: 'Google Pixel 8 Pro',
    description: 'Google Pixel 8 Pro - 256GB, Google Tensor G3, 6.7" LTPO OLED display, 50MP triple camera system, 7 years of updates. Color: Obsidian. Weight: 213g. Dimensions: 162.6 x 76.5 x 8.8mm. Temperature sensor included.',
    price: 999.00,
    currency: 'USD'
  },
  {
    sku: 'LAP-DELL-XPS15',
    name: 'Dell XPS 15 9530',
    description: 'Dell XPS 15 - Intel Core i7-13700H, NVIDIA RTX 4060 8GB, 32GB DDR5 RAM, 1TB NVMe SSD, 15.6" 3.5K OLED touch display, Windows 11 Pro. Color: Platinum Silver. Weight: 1.86kg. Thunderbolt 4 ports.',
    price: 2199.00,
    currency: 'USD'
  },
  {
    sku: 'LAP-ASUS-ZEN14',
    name: 'ASUS Zenbook 14 OLED',
    description: 'ASUS Zenbook 14 - Intel Core Ultra 7, Intel Arc Graphics, 16GB LPDDR5X RAM, 1TB SSD, 14" 2.8K OLED display, 75Wh battery. Color: Ponder Blue. Weight: 1.2kg. Ultra-portable with premium build quality.',
    price: 1299.00,
    currency: 'USD'
  },
  {
    sku: 'TAB-TABS9U-256',
    name: 'Samsung Galaxy Tab S9 Ultra',
    description: 'Samsung Galaxy Tab S9 Ultra - Snapdragon 8 Gen 2, 256GB storage, 14.6" Dynamic AMOLED 2X display, 120Hz, S Pen included, IP68 rated. Color: Graphite. Weight: 732g. 11200mAh battery with 45W fast charging.',
    price: 1199.00,
    currency: 'USD'
  },
  {
    sku: 'WATCH-GW6C-47',
    name: 'Samsung Galaxy Watch 6 Classic',
    description: 'Samsung Galaxy Watch 6 Classic - 47mm, Rotating bezel, Super AMOLED display, Wear OS, Advanced sleep tracking, Body composition analysis. Color: Black. Weight: 59g. 5ATM + IP68 water resistant.',
    price: 429.00,
    currency: 'USD'
  },
  {
    sku: 'AUDIO-APM-MAX',
    name: 'Apple AirPods Max',
    description: 'Apple AirPods Max - Active Noise Cancellation, Spatial audio, Adaptive EQ, 20-hour battery life, Premium over-ear design with memory foam cushions. Color: Silver. Weight: 384.8g. Includes Smart Case.',
    price: 549.00,
    currency: 'USD'
  },
  {
    sku: 'AUDIO-BOSE-QC45',
    name: 'Bose QuietComfort 45',
    description: 'Bose QuietComfort 45 - Legendary noise cancellation, TriPort acoustic architecture, 24-hour battery, Aware mode, USB-C charging. Color: Triple Black. Weight: 240g. Comfortable for all-day wear.',
    price: 329.00,
    currency: 'USD'
  },
  {
    sku: 'GAME-XBOX-SX',
    name: 'Xbox Series X',
    description: 'Microsoft Xbox Series X - 1TB SSD, 4K gaming at 120fps, 12 teraflops GPU, Quick Resume, Game Pass compatible. Color: Black. Weight: 4.45kg. Dimensions: 301 x 151 x 151mm. Optical drive included.',
    price: 499.00,
    currency: 'USD'
  },
  {
    sku: 'GAME-SWITCH-OLED',
    name: 'Nintendo Switch OLED',
    description: 'Nintendo Switch OLED - 7" OLED screen, Enhanced audio, 64GB internal storage, Adjustable stand, Dock with LAN port. Color: White. Weight: 320g (handheld). Battery: 4.5-9 hours. Joy-Con controllers included.',
    price: 349.00,
    currency: 'USD'
  },
  {
    sku: 'CAM-SONY-A7IV',
    name: 'Sony Alpha 7 IV',
    description: 'Sony A7 IV - 33MP full-frame sensor, 4K 60fps video, 10fps burst shooting, 5-axis stabilization, 759-point AF system. Body only. Weight: 658g. Dual card slots (CFexpress Type A / SD). Weather-sealed magnesium body.',
    price: 2499.00,
    currency: 'USD'
  },
  {
    sku: 'CAM-CANON-R6II',
    name: 'Canon EOS R6 Mark II',
    description: 'Canon EOS R6 II - 24.2MP full-frame sensor, 6K RAW video, 40fps burst, Dual Pixel CMOS AF II, 8-stop IBIS. Body only. Weight: 670g. Dual UHS-II SD card slots. Enhanced weather sealing.',
    price: 2399.00,
    currency: 'USD'
  },
  {
    sku: 'MON-DELL-U2723DE',
    name: 'Dell UltraSharp 27" QHD',
    description: 'Dell U2723DE - 27" QHD (2560x1440), IPS Black technology, 99% sRGB, USB-C 90W power delivery, RJ45 ethernet, Height adjustable stand. Color: Platinum Silver. Weight: 5.5kg. ComfortView Plus.',
    price: 599.00,
    currency: 'USD'
  }
];

const sampleOrders = [
  {
    customer_name: 'Arjun Mehta',
    customer_email: 'arjun.mehta@gmail.com',
    customer_phone: '+91-98765-11111',
    customer_address: 'Flat 301, Sunrise Apartments, Andheri West, Mumbai 400058',
    status: 'delivered',
    items: [
      { product_sku: 'PHONE-IP15PM-256', quantity: 2 },
      { product_sku: 'WATCH-AW-S9-45', quantity: 1 }
    ]
  },
  {
    customer_name: 'Jennifer Smith',
    customer_email: 'jsmith@email.com',
    customer_phone: '+1-555-0145',
    customer_address: '456 Oak Street, Apt 12B, Los Angeles, CA 90012',
    status: 'shipped',
    items: [
      { product_sku: 'LAP-DELL-XPS15', quantity: 1 },
      { product_sku: 'AUDIO-BOSE-QC45', quantity: 1 }
    ]
  },
  {
    customer_name: 'Priya Desai',
    customer_email: 'priya.desai@yahoo.in',
    customer_phone: '+91-98200-22222',
    customer_address: 'House No. 45, Sector 21, Gurugram, Haryana 122016',
    status: 'packing',
    items: [
      { product_sku: 'LAP-LEGION-7I', quantity: 1 },
      { product_sku: 'GAME-PS5-SLIM', quantity: 1 }
    ]
  },
  {
    customer_name: 'Robert Johnson',
    customer_email: 'rjohnson@company.com',
    customer_phone: '+1-212-555-0198',
    customer_address: '789 Madison Avenue, Suite 500, New York, NY 10022',
    status: 'picking',
    items: [
      { product_sku: 'CAM-SONY-A7IV', quantity: 1 },
      { product_sku: 'MON-DELL-U2723DE', quantity: 2 }
    ]
  },
  {
    customer_name: 'Vikram Singh',
    customer_email: 'vikram.singh@outlook.com',
    customer_phone: '+91-99999-33333',
    customer_address: 'Plot 12, Whitefield Main Road, Bangalore 560066',
    status: 'delivered',
    items: [
      { product_sku: 'TAB-IPADP13-512', quantity: 1 },
      { product_sku: 'AUDIO-SONY-XM5', quantity: 1 }
    ]
  },
  {
    customer_name: 'Emily Chen',
    customer_email: 'emily.chen@tech.com',
    customer_phone: '+1-415-555-0167',
    customer_address: '234 Market Street, San Francisco, CA 94102',
    status: 'pending',
    items: [
      { product_sku: 'PHONE-P8P-256', quantity: 3 },
      { product_sku: 'WATCH-GW6C-47', quantity: 2 }
    ]
  },
  {
    customer_name: 'Ananya Iyer',
    customer_email: 'ananya.iyer@gmail.com',
    customer_phone: '+91-44-9876-5432',
    customer_address: 'No. 78, Anna Nagar West, Chennai 600040',
    status: 'shipped',
    items: [
      { product_sku: 'PHONE-S24U-512', quantity: 1 },
      { product_sku: 'PHONE-OP12P-256', quantity: 1 }
    ]
  },
  {
    customer_name: 'David Martinez',
    customer_email: 'dmartinez@business.com',
    customer_phone: '+1-305-555-0123',
    customer_address: '567 Biscayne Blvd, Miami, FL 33132',
    status: 'delivered',
    items: [
      { product_sku: 'LAP-ASUS-ZEN14', quantity: 5 },
      { product_sku: 'AUDIO-APM-MAX', quantity: 3 }
    ]
  }
];

console.log('🚀 Starting comprehensive database seeding...\n');

let stats = {
  warehouses: 0,
  suppliers: 0,
  users: 0,
  products: 0,
  orders: 0
};

// Helper functions
const insertWarehouse = (warehouse) => {
  return new Promise((resolve) => {
    db.run(
      'INSERT INTO warehouses (name, location, capacity) VALUES (?, ?, ?)',
      [warehouse.name, warehouse.location, warehouse.capacity],
      function(err) {
        if (err) {
          if (!err.message.includes('UNIQUE')) {
            console.log(`⚠️  Warehouse: ${warehouse.name} - ${err.message}`);
          }
        } else {
          console.log(`✅ Warehouse: ${warehouse.name}`);
          stats.warehouses++;
        }
        resolve(this?.lastID);
      }
    );
  });
};

const insertSupplier = (supplier) => {
  return new Promise((resolve) => {
    db.run(
      'INSERT INTO suppliers (name, contact_person, email, phone, address) VALUES (?, ?, ?, ?, ?)',
      [supplier.name, supplier.contact_person, supplier.email, supplier.phone, supplier.address],
      function(err) {
        if (err) {
          if (!err.message.includes('UNIQUE')) {
            console.log(`⚠️  Supplier: ${supplier.name} - ${err.message}`);
          }
        } else {
          console.log(`✅ Supplier: ${supplier.name}`);
          stats.suppliers++;
        }
        resolve();
      }
    );
  });
};

const insertUser = (user) => {
  return new Promise((resolve) => {
    const hashedPassword = bcrypt.hashSync(user.password, 10);
    db.run(
      'INSERT INTO users (username, password_hash, role, warehouse_id) VALUES (?, ?, ?, ?)',
      [user.username, hashedPassword, user.role, user.warehouse_id],
      function(err) {
        if (err) {
          if (!err.message.includes('UNIQUE')) {
            console.log(`⚠️  User: ${user.username} - ${err.message}`);
          }
        } else {
          console.log(`✅ User: ${user.username} (${user.role})`);
          stats.users++;
        }
        resolve(this?.lastID);
      }
    );
  });
};

const insertProduct = (product) => {
  return new Promise((resolve) => {
    db.run(
      'INSERT INTO products (sku, name, description, price, currency, quality_status) VALUES (?, ?, ?, ?, ?, ?)',
      [product.sku, product.name, product.description, product.price, product.currency, 'passed'],
      function(err) {
        if (err) {
          if (!err.message.includes('UNIQUE')) {
            console.log(`⚠️  Product: ${product.name} - ${err.message}`);
          }
        } else {
          console.log(`✅ Product: ${product.name} (${product.currency} ${product.price})`);
          stats.products++;
        }
        resolve();
      }
    );
  });
};

const insertOrder = (order, userId) => {
  return new Promise((resolve) => {
    // Get product IDs and calculate total
    const skus = order.items.map(item => `'${item.product_sku}'`).join(',');
    db.all(`SELECT id, sku, price FROM products WHERE sku IN (${skus})`, [], (err, products) => {
      if (err || !products.length) {
        console.log(`⚠️  Order for ${order.customer_name} - Products not found`);
        resolve();
        return;
      }

      const productMap = {};
      products.forEach(p => { productMap[p.sku] = p; });

      let totalAmount = 0;
      order.items.forEach(item => {
        const product = productMap[item.product_sku];
        if (product) {
          totalAmount += product.price * item.quantity;
        }
      });

      db.run(
        'INSERT INTO orders (customer_name, customer_email, customer_phone, customer_address, status, total_amount, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [order.customer_name, order.customer_email, order.customer_phone, order.customer_address, order.status, totalAmount, userId],
        function(err) {
          if (err) {
            console.log(`⚠️  Order: ${order.customer_name} - ${err.message}`);
            resolve();
            return;
          }

          const orderId = this.lastID;
          
          // Insert order items
          const stmt = db.prepare('INSERT INTO order_items (order_id, product_id, quantity, unit_price, total_price) VALUES (?, ?, ?, ?, ?)');
          order.items.forEach(item => {
            const product = productMap[item.product_sku];
            if (product) {
              const totalPrice = product.price * item.quantity;
              stmt.run(orderId, product.id, item.quantity, product.price, totalPrice);
            }
          });
          stmt.finalize();

          console.log(`✅ Order: ${order.customer_name} - ${order.items.length} items (${order.status})`);
          stats.orders++;
          resolve();
        }
      );
    });
  });
};

// Main seeding function
const seedDatabase = async () => {
  console.log('📦 Seeding Warehouses...');
  for (const warehouse of sampleWarehouses) {
    await insertWarehouse(warehouse);
  }

  console.log('\n🏢 Seeding Suppliers...');
  for (const supplier of sampleSuppliers) {
    await insertSupplier(supplier);
  }

  console.log('\n👥 Seeding Users...');
  let firstUserId = null;
  for (const user of sampleUsers) {
    const userId = await insertUser(user);
    if (!firstUserId && userId) firstUserId = userId;
  }

  console.log('\n📱 Seeding Products...');
  for (const product of sampleProducts) {
    await insertProduct(product);
  }

  console.log('\n🛒 Seeding Orders...');
  // Use first created user or fallback to user ID 1
  const orderUserId = firstUserId || 1;
  for (const order of sampleOrders) {
    await insertOrder(order, orderUserId);
  }

  console.log('\n' + '='.repeat(60));
  console.log('🎉 Database Seeding Complete!');
  console.log('='.repeat(60));
  console.log(`📦 Warehouses: ${stats.warehouses} added`);
  console.log(`🏢 Suppliers: ${stats.suppliers} added`);
  console.log(`👥 Users: ${stats.users} added`);
  console.log(`📱 Products: ${stats.products} added`);
  console.log(`🛒 Orders: ${stats.orders} added`);
  console.log('='.repeat(60) + '\n');

  db.close();
};

seedDatabase();
