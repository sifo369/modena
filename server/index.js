import express from 'express';
import cors from 'cors';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const db = new Database(path.join(__dirname, 'store.db'));

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    price REAL NOT NULL,
    image TEXT,
    category TEXT
  );

  CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    mobile TEXT NOT NULL,
    city TEXT NOT NULL,
    items TEXT NOT NULL,
    total REAL NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed products if empty
const productCount = db.prepare('SELECT COUNT(*) as count FROM products').get();
if (productCount.count === 0) {
  const insertProduct = db.prepare(`
    INSERT INTO products (name, description, price, image, category) VALUES (?, ?, ?, ?, ?)
  `);
  const products = [
    ['Classic Leather Tote', 'Elegant tan leather tote with gold hardware. Perfect for work or travel.', 189.99, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop', 'Tote'],
    ['Crossbody Saddle Bag', 'Chic small crossbody in soft blush suede.', 129.99, 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop', 'Crossbody'],
    ['Structured Top Handle', 'Sophisticated black structured bag with top handle.', 249.99, 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=400&h=400&fit=crop', 'Top Handle'],
    ['Mini Chain Strap', 'Evening-ready mini bag with metallic chain strap.', 159.99, 'https://images.unsplash.com/photo-1594221708779-94832f4320d1?w=400&h=400&fit=crop', 'Clutch'],
    ['Woven Straw Tote', 'Summer-ready woven straw tote with leather trim.', 89.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop', 'Tote'],
    ['Quilted Flap Bag', 'Timeless quilted design in cream.', 279.99, 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop', 'Flap'],
    ['Bucket Bag', 'Casual camel leather bucket bag.', 139.99, 'https://images.unsplash.com/photo-1549576490-b0b4831ef60a?w=400&h=400&fit=crop', 'Bucket'],
    ['Satchel with Shoulder Strap', 'Professional satchel in deep burgundy.', 199.99, 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&h=400&fit=crop', 'Satchel'],
  ];
  for (const p of products) {
    insertProduct.run(...p);
  }
}

// GET products
app.get('/api/products', (req, res) => {
  const products = db.prepare('SELECT * FROM products').all();
  res.json(products);
});

// POST order (submit cart)
app.post('/api/orders', (req, res) => {
  const { customer_name, mobile, city, items, total } = req.body;
  if (!customer_name || !mobile || !city || !items || !total) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const insert = db.prepare(`
    INSERT INTO orders (customer_name, mobile, city, items, total) VALUES (?, ?, ?, ?, ?)
  `);
  insert.run(customer_name, mobile, city, JSON.stringify(items), total);
  res.json({ success: true, message: 'Order placed successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
