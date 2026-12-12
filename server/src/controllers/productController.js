import { getPGPool } from '../config/database.js';

export const getAllProducts = async (req, res, next) => {
  try {
    const pool = getPGPool();
    const result = await pool.query(
      'SELECT * FROM products ORDER BY id'
    );
    
    res.json({
      success: true,
      count: result.rows.length,
      products: result.rows
    });
  } catch (error) {
    next(error);
  }
};

export const searchProducts = async (req, res, next) => {
  try {
    const { q } = req.query;
    const pool = getPGPool();
    
    if (!q) {
      return getAllProducts(req, res, next);
    }
    
    const searchTerm = `%${q}%`;
    const result = await pool.query(
      `SELECT * FROM products 
       WHERE name ILIKE $1 OR description ILIKE $1 OR category ILIKE $1
       ORDER BY id`,
      [searchTerm]
    );
    
    res.json({
      success: true,
      count: result.rows.length,
      query: q,
      products: result.rows
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const pool = getPGPool();
    
    const result = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [id]
    );
    
    if (result.rows.length === 0) {
      const error = new Error('Product not found');
      error.statusCode = 404;
      throw error;
    }
    
    res.json({
      success: true,
      product: result.rows[0]
    });
  } catch (error) {
    next(error);
  }
};
