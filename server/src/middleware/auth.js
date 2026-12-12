import jwt from 'jsonwebtoken';

export const authenticate = (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      const error = new Error('Authentication required');
      error.statusCode = 401;
      throw error;
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
    req.user = decoded;
    next();
  } catch (error) {
    error.statusCode = 401;
    error.message = 'Invalid or expired token';
    next(error);
  }
};
