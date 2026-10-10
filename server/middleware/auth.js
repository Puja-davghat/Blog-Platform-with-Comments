const jwt = require('jsonwebtoken');
const pool = require('../config/db');

const JWT_SECRET = process.env.JWT_SECRET || 'inkwell-dev-secret-change-me';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';

/**
 * Generate a JWT for a user object.
 */
function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES }
  );
}

/**
 * Middleware: require a valid JWT.
 * Attaches req.user = { id, email, role, name, ... }
 */
async function requireAuth(req, res, next) {
  try {
    // Check Authorization header first, then cookie
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7);
    } else if (req.cookies && req.cookies.inkwell_token) {
      token = req.cookies.inkwell_token;
    }

    if (!token) {
      return res.status(401).json({ error: 'Authentication required. Please log in.' });
    }

    const decoded = jwt.verify(token, JWT_SECRET);

    // Fetch fresh user from DB (ensures account still exists and role is current)
    const { rows } = await pool.query(
      'SELECT id, name, email, role, avatar, bio, is_verified, created_at FROM users WHERE id = $1',
      [decoded.id]
    );

    if (!rows.length) {
      return res.status(401).json({ error: 'User account not found.' });
    }

    req.user = rows[0];
    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'Session expired. Please log in again.' });
    }
    return res.status(401).json({ error: 'Invalid authentication token.' });
  }
}

/**
 * Middleware: optional auth — populates req.user if token is present, but doesn't block.
 */
async function optionalAuth(req, res, next) {
  try {
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7);
    } else if (req.cookies && req.cookies.inkwell_token) {
      token = req.cookies.inkwell_token;
    }

    if (token) {
      const decoded = jwt.verify(token, JWT_SECRET);
      const { rows } = await pool.query(
        'SELECT id, name, email, role, avatar, bio, is_verified, created_at FROM users WHERE id = $1',
        [decoded.id]
      );
      if (rows.length) {
        req.user = rows[0];
      }
    }
  } catch (_) {
    // Token invalid or expired — proceed as guest
  }
  next();
}

module.exports = { signToken, requireAuth, optionalAuth, JWT_SECRET };
