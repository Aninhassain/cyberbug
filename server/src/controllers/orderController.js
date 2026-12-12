import { getPGPool } from '../config/database.js';

export const getAllOrders = async (req, res, next) => {
  try {
    const pool = getPGPool();
    const result = await pool.query(
      `SELECT o.*, u.username 
       FROM orders o 
       JOIN users u ON o.user_id = u.id 
       ORDER BY o.created_at DESC`
    );
    
    res.json({
      success: true,
      count: result.rows.length,
      orders: result.rows
    });
  } catch (error) {
    next(error);
  }
};

export const getUserOrders = async (req, res, next) => {
  try {
    const pool = getPGPool();
    const result = await pool.query(
      `SELECT o.*, u.username 
       FROM orders o 
       JOIN users u ON o.user_id = u.id 
       WHERE o.user_id = $1
       ORDER BY o.created_at DESC`,
      [req.user.userId]
    );
    
    res.json({
      success: true,
      count: result.rows.length,
      orders: result.rows
    });
  } catch (error) {
    next(error);
  }
};
