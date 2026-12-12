export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  return password && password.length >= 6;
};

export const validateRegistration = (req, res, next) => {
  const { username, email, password } = req.body;
  
  if (!username || username.length < 3) {
    const error = new Error('Username must be at least 3 characters');
    error.statusCode = 400;
    return next(error);
  }
  
  if (!validateEmail(email)) {
    const error = new Error('Invalid email address');
    error.statusCode = 400;
    return next(error);
  }
  
  if (!validatePassword(password)) {
    const error = new Error('Password must be at least 6 characters');
    error.statusCode = 400;
    return next(error);
  }
  
  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  
  if (!validateEmail(email)) {
    const error = new Error('Invalid email address');
    error.statusCode = 400;
    return next(error);
  }
  
  if (!password) {
    const error = new Error('Password is required');
    error.statusCode = 400;
    return next(error);
  }
  
  next();
};
