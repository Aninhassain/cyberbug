import bcrypt from 'bcryptjs';
import { connectPostgreSQL, getPGPool, closeConnections } from './database.js';

const seedDatabase = async () => {
  try {
    await connectPostgreSQL();
    const pool = getPGPool();
    
    console.log('Starting database seeding...');
    
    // Clear existing data
    await pool.query('DELETE FROM order_items');
    await pool.query('DELETE FROM orders');
    await pool.query('DELETE FROM products');
    await pool.query('DELETE FROM users');
    console.log('Cleared existing data');
    
    // Seed users
    const hashedPassword = await bcrypt.hash('password123', 10);
    const userResult = await pool.query(
      `INSERT INTO users (username, email, password_hash, role) 
       VALUES ($1, $2, $3, $4) RETURNING id`,
      ['testuser', 'test@example.com', hashedPassword, 'user']
    );
    const adminResult = await pool.query(
      `INSERT INTO users (username, email, password_hash, role) 
       VALUES ($1, $2, $3, $4) RETURNING id`,
      ['admin', 'admin@example.com', hashedPassword, 'admin']
    );
    console.log('✓ Seeded users');
    
    // Seed products
    const products = [
      { name: 'Wireless Headphones', description: 'High-quality wireless headphones with noise cancellation', price: 99.99, category: 'Electronics', stock: 50 },
      { name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with cherry switches', price: 149.99, category: 'Electronics', stock: 30 },
      { name: 'USB-C Hub', description: '7-in-1 USB-C hub for laptops', price: 39.99, category: 'Accessories', stock: 100 },
      { name: 'Wireless Mouse', description: 'Ergonomic wireless mouse with precision tracking', price: 29.99, category: 'Electronics', stock: 75 },
      { name: 'Laptop Stand', description: 'Adjustable aluminum laptop stand', price: 49.99, category: 'Accessories', stock: 40 },
      { name: 'Webcam HD', description: '1080p HD webcam with microphone', price: 59.99, category: 'Electronics', stock: 25 },
      { name: 'Monitor Light Bar', description: 'Screen bar with adjustable brightness', price: 79.99, category: 'Accessories', stock: 35 },
      { name: 'Desk Mat', description: 'Large desk mat with smooth surface', price: 19.99, category: 'Accessories', stock: 60 },
    ];
    
    for (const product of products) {
      await pool.query(
        `INSERT INTO products (name, description, price, category, stock) 
         VALUES ($1, $2, $3, $4, $5)`,
        [product.name, product.description, product.price, product.category, product.stock]
      );
    }
    console.log('✓ Seeded products');
    
    // Seed a sample order
    await pool.query(
      `INSERT INTO orders (user_id, total, status) 
       VALUES ($1, $2, $3)`,
      [userResult.rows[0].id, 99.99, 'completed']
    );
    console.log('✓ Seeded orders');
    
    console.log('Database seeding completed successfully!');
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  } finally {
    await closeConnections();
    process.exit(0);
  }
};

seedDatabase();
