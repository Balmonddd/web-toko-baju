const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());

// MySQL Configuration
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'williamr.04/08', // Ubah jika MySQL Anda menggunakan password!
};

const dbName = 'toko_baju_db';
let pool;

async function initDB() {
  try {
    console.log('Connecting to MySQL...');
    // 1. Connect without DB selected to create it if it doesn't exist
    const connection = await mysql.createConnection(dbConfig);
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${dbName}`);
    await connection.end();

    // 2. Create a connection pool with the database selected
    pool = mysql.createPool({
      ...dbConfig,
      database: dbName,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log(`Connected to MySQL database: ${dbName}`);

    // 3. Create tables
    await pool.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        price INT NOT NULL,
        category VARCHAR(100) NOT NULL,
        img TEXT NOT NULL
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        customer_name VARCHAR(255),
        customer_email VARCHAR(255),
        address TEXT,
        payment_method VARCHAR(50),
        subtotal INT NOT NULL,
        shipping INT NOT NULL,
        discount INT NOT NULL,
        total INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        product_id INT NOT NULL,
        product_name VARCHAR(255) NOT NULL,
        qty INT NOT NULL,
        price INT NOT NULL,
        FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
      )
    `);

    // 4. Seed products if empty
    const [rows] = await pool.query('SELECT COUNT(*) as count FROM products');
    if (rows[0].count === 0) {
      console.log('Seeding products table...');
      const seedData = [
        // Shirts
        ['Casual Denim Shirt', 85, 'shirts', 'https://images.unsplash.com/photo-1596755094514-f87e32f85e23?q=80&w=600&auto=format&fit=crop'],
        ['Playful Cotton Tee', 25, 'shirts', 'https://images.unsplash.com/photo-1519238263530-99abad674e40?q=80&w=600&auto=format&fit=crop'],
        ['Summer Floral Blouse', 75, 'shirts', 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?q=80&w=600&auto=format&fit=crop'],
        ['Silk Wrap Dress', 180, 'shirts', 'https://images.unsplash.com/photo-1515347619152-16b7e640d216?q=80&w=600&auto=format&fit=crop'],
        // Pants
        ['Tiny Denim Overalls', 55, 'pants', 'https://images.unsplash.com/photo-1519689680058-324335877eba?q=80&w=600&auto=format&fit=crop'],
        ['Classic Chinos', 65, 'pants', 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=600&auto=format&fit=crop'],
        ['Slim Fit Jeans', 75, 'pants', 'https://images.unsplash.com/photo-1542272604-78021b0e5170?q=80&w=600&auto=format&fit=crop'],
        // Shoes
        ['Classic Formal Shoes', 150, 'shoes', 'https://images.unsplash.com/photo-1614252339460-e1f15783459f?q=80&w=600&auto=format&fit=crop'],
        ['Soft Sneakers', 40, 'shoes', 'https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600&auto=format&fit=crop'],
        ['Leather Boots', 120, 'shoes', 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=600&auto=format&fit=crop'],
        // Bags
        ['Elegant Leather Tote', 125, 'bags', 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop'],
        ['Canvas Backpack', 45, 'bags', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=600&auto=format&fit=crop']
      ];

      for (const item of seedData) {
        await pool.query('INSERT INTO products (name, price, category, img) VALUES (?, ?, ?, ?)', item);
      }
      console.log('Seeding complete.');
    }
  } catch (error) {
    console.error('Error initializing MySQL database:', error.message);
    console.log('Pastikan MySQL sudah running dan password root di server.js sudah benar!');
  }
}

// Call initDB immediately
initDB();

// GET all products
app.get('/api/products', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM products');
    
    // Group by category
    const categorized = rows.reduce((acc, row) => {
      const cat = row.category;
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push({
        id: row.id,
        name: row.name,
        price: `$${row.price}`, // Keep string format for frontend compatibility
        numericPrice: row.price,
        img: row.img
      });
      return acc;
    }, {});
    
    res.json({
      all: rows.map(r => ({ ...r, price: `$${r.price}`, numericPrice: r.price })),
      categorized
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST order
app.post('/api/orders', async (req, res) => {
  const { customer, items, payment, summary } = req.body;
  
  if (!items || items.length === 0) {
    return res.status(400).json({ error: 'Order must contain items' });
  }

  let connection;
  try {
    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [orderResult] = await connection.query(
      `INSERT INTO orders (customer_name, customer_email, address, payment_method, subtotal, shipping, discount, total) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        customer?.name || 'Guest',
        customer?.email || '',
        customer?.address || '',
        payment?.method || 'card',
        summary?.subtotal || 0,
        summary?.shipping || 0,
        summary?.discount || 0,
        summary?.total || 0
      ]
    );

    const orderId = orderResult.insertId;

    for (const item of items) {
      const numericPrice = typeof item.price === 'string' ? parseInt(item.price.replace('$', ''), 10) : item.price;
      const productId = typeof item.id === 'number' ? item.id : 0; 
      
      await connection.query(
        `INSERT INTO order_items (order_id, product_id, product_name, qty, price) VALUES (?, ?, ?, ?, ?)`,
        [orderId, productId, item.name, item.qty, numericPrice]
      );
    }

    await connection.commit();
    res.status(201).json({ message: 'Order placed successfully', orderId });
  } catch (error) {
    if (connection) await connection.rollback();
    res.status(500).json({ error: error.message });
  } finally {
    if (connection) connection.release();
  }
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
