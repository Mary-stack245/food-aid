import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Protect routes and optionally allow only certain roles
export const protect = (roles = []) => (req, res, next) => {
  // Get token from Authorization header: "Bearer <token>"
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Not authorized' });

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // Attach user info to request
    req.user = decoded;

    // If roles are specified, check if user's role is allowed
    if (roles.length && !roles.includes(decoded.role)) {
      return res.status(403).json({ message: 'Forbidden: Access denied' });
    }

    next();
  } catch (err) {
    res.status(401).json({ message: 'Token is invalid' });
  }
};
