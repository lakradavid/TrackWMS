import sqlite3 from 'sqlite3';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const db = new sqlite3.Database(join(__dirname, 'wms.db'));

const sampleProducts = [
  // Smartphones
  {
    sku: 'PHONE-IP15PM-256',
    name: 'iPhone 15 Pro Max',
    description: 'Apple iPhone 15 Pro Max - 256GB, A17 Pro chip, 6.7" Super Retina XDR display, Titanium design, 48MP main camera, 5x optical zoom. Color: Natural Titanium. Weight: 221g. Dimensions: 159.9 x 76.7 x 8.25mm. 5G enabled.',
    price: 1199.00,
    currency: 'USD'
  },
  {
    sku: 'PHONE-S24U-512',
    name: 'Samsung Galaxy S24 Ultra',
    description: 'Samsung Galaxy S24 Ultra - 512GB, Snapdragon 8 Gen 3, 6.8" Dynamic AMOLED 2X display, 200MP camera, S Pen included, 5000mAh battery. Color: Titanium Gray. Weight: 232g. Dimensions: 162.3 x 79.0 x 8.6mm. IP68 water resistant.',
    price: 1299.00,
    currency: 'USD'
  },
  {
    sku: 'PHONE-P8P-256',
    name: 'Google Pixel 8 Pro',
    description: 'Google Pixel 8 Pro - 256GB, Google Tensor G3, 6.7" LTPO OLED display, 50MP triple camera system, 7 years of updates. Color: Obsidian. Weight: 213g. Dimensions: 162.6 x 76.5 x 8.8mm. Temperature sensor included.',
    price: 999.00,
    currency: 'USD'
  },
  {
    sku: 'PHONE-OP12P-256',
    name: 'OnePlus 12 Pro',
    description: 'OnePlus 12 Pro - 256GB, Snapdragon 8 Gen 3, 6.82" AMOLED display, 120Hz refresh rate, 5400mAh battery, 100W fast charging. Color: Flowy Emerald. Weight: 220g. Hasselblad camera system with 50MP main sensor.',
    price: 899.00,
    currency: 'USD'
  },

  // Laptops
  {
    sku: 'LAP-MBP16-M3P',
    name: 'MacBook Pro 16" M3 Pro',
    description: 'Apple MacBook Pro 16" - M3 Pro chip (12-core CPU, 18-core GPU), 36GB unified memory, 512GB SSD, Liquid Retina XDR display, 22-hour battery life. Color: Space Black. Weight: 2.15kg. Dimensions: 35.57 x 24.81 x 1.68cm.',
    price: 2499.00,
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
    sku: 'LAP-LEGION-7I',
    name: 'Lenovo Legion 7i Gen 8',
    description: 'Lenovo Legion 7i - Intel Core i9-13900HX, NVIDIA RTX 4080 12GB, 32GB DDR5 RAM, 2TB PCIe SSD, 16" WQXGA 240Hz display, RGB keyboard. Color: Storm Grey. Weight: 2.5kg. Advanced cooling system with vapor chamber.',
    price: 2799.00,
    currency: 'USD'
  },
  {
    sku: 'LAP-ASUS-ZEN14',
    name: 'ASUS Zenbook 14 OLED',
    description: 'ASUS Zenbook 14 - Intel Core Ultra 7, Intel Arc Graphics, 16GB LPDDR5X RAM, 1TB SSD, 14" 2.8K OLED display, 75Wh battery. Color: Ponder Blue. Weight: 1.2kg. Ultra-portable with premium build quality.',
    price: 1299.00,
    currency: 'USD'
  },

  // Tablets
  {
    sku: 'TAB-IPADP13-512',
    name: 'iPad Pro 13" M4',
    description: 'Apple iPad Pro 13" - M4 chip, 512GB storage, 13" Ultra Retina XDR display, ProMotion 120Hz, Face ID, Apple Pencil Pro support. Color: Space Black. Weight: 579g. Thickness: 5.1mm. Nano-texture glass option.',
    price: 1499.00,
    currency: 'USD'
  },
  {
    sku: 'TAB-TABS9U-256',
    name: 'Samsung Galaxy Tab S9 Ultra',
    description: 'Samsung Galaxy Tab S9 Ultra - Snapdragon 8 Gen 2, 256GB storage, 14.6" Dynamic AMOLED 2X display, 120Hz, S Pen included, IP68 rated. Color: Graphite. Weight: 732g. 11200mAh battery with 45W fast charging.',
    price: 1199.00,
    currency: 'USD'
  },

  // Smartwatches
  {
    sku: 'WATCH-AW-S9-45',
    name: 'Apple Watch Series 9 45mm',
    description: 'Apple Watch Series 9 - S9 SiP chip, 45mm case, Always-On Retina display, Blood oxygen sensor, ECG app, Crash detection, Water resistant 50m. Color: Midnight Aluminum. Weight: 38.7g. GPS + Cellular.',
    price: 499.00,
    currency: 'USD'
  },
  {
    sku: 'WATCH-GW6C-47',
    name: 'Samsung Galaxy Watch 6 Classic',
    description: 'Samsung Galaxy Watch 6 Classic - 47mm, Rotating bezel, Super AMOLED display, Wear OS, Advanced sleep tracking, Body composition analysis. Color: Black. Weight: 59g. 5ATM + IP68 water resistant.',
    price: 429.00,
    currency: 'USD'
  },

  // Headphones
  {
    sku: 'AUDIO-APM-MAX',
    name: 'Apple AirPods Max',
    description: 'Apple AirPods Max - Active Noise Cancellation, Spatial audio, Adaptive EQ, 20-hour battery life, Premium over-ear design with memory foam cushions. Color: Silver. Weight: 384.8g. Includes Smart Case.',
    price: 549.00,
    currency: 'USD'
  },
  {
    sku: 'AUDIO-SONY-XM5',
    name: 'Sony WH-1000XM5',
    description: 'Sony WH-1000XM5 - Industry-leading noise cancellation, 30-hour battery, LDAC audio, 8 microphones for crystal clear calls, Multipoint connection. Color: Black. Weight: 250g. Foldable design with premium case.',
    price: 399.00,
    currency: 'USD'
  },
  {
    sku: 'AUDIO-BOSE-QC45',
    name: 'Bose QuietComfort 45',
    description: 'Bose QuietComfort 45 - Legendary noise cancellation, TriPort acoustic architecture, 24-hour battery, Aware mode, USB-C charging. Color: Triple Black. Weight: 240g. Comfortable for all-day wear.',
    price: 329.00,
    currency: 'USD'
  },

  // Gaming Consoles
  {
    sku: 'GAME-PS5-SLIM',
    name: 'PlayStation 5 Slim',
    description: 'Sony PlayStation 5 Slim - 1TB SSD, 4K gaming up to 120fps, Ray tracing, 3D audio, DualSense wireless controller included. Color: White. Weight: 3.2kg. Dimensions: 358 x 96 x 216mm. Disc version.',
    price: 499.00,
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

  // Cameras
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

  // Monitors
  {
    sku: 'MON-LG-27GP950',
    name: 'LG UltraGear 27" 4K Gaming',
    description: 'LG 27GP950 - 27" 4K UHD (3840x2160), 144Hz Nano IPS, 1ms response, HDMI 2.1, DisplayPort 1.4, HDR600, G-SYNC compatible. Color: Black. Weight: 6.4kg. VESA mount compatible. RGB lighting.',
    price: 799.00,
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

console.log('Starting to seed products...\n');

let successCount = 0;
let errorCount = 0;

const insertProduct = (product) => {
  return new Promise((resolve, reject) => {
    db.run(
      'INSERT INTO products (sku, name, description, price, currency, quality_status) VALUES (?, ?, ?, ?, ?, ?)',
      [product.sku, product.name, product.description, product.price, product.currency, 'passed'],
      function(err) {
        if (err) {
          if (err.message.includes('UNIQUE constraint failed')) {
            console.log(`⚠️  Skipped: ${product.name} (already exists)`);
          } else {
            console.log(`❌ Error: ${product.name} - ${err.message}`);
            errorCount++;
          }
          resolve();
        } else {
          console.log(`✅ Added: ${product.name} (SKU: ${product.sku})`);
          successCount++;
          resolve();
        }
      }
    );
  });
};

const seedProducts = async () => {
  for (const product of sampleProducts) {
    await insertProduct(product);
  }
  
  console.log('\n' + '='.repeat(50));
  console.log(`Seeding complete!`);
  console.log(`✅ Successfully added: ${successCount} products`);
  console.log(`⚠️  Skipped/Errors: ${errorCount} products`);
  console.log('='.repeat(50) + '\n');
  
  db.close();
};

seedProducts();
