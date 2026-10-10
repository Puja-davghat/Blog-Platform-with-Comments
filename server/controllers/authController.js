const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const pool = require('../config/db');
const { signToken } = require('../middleware/auth');
const sendEmail = require('../utils/sendEmail');

const authController = {
  // Register a new user
  async register(req, res, next) {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email, and password are required' });
      }

      // Check if user already exists
      const existingUser = await pool.query('SELECT id FROM users WHERE email = $1', [email.toLowerCase()]);
      if (existingUser.rows.length > 0) {
        return res.status(409).json({ error: 'User already exists with this email' });
      }

      // Hash password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(password, salt);

      // Insert new user
      const result = await pool.query(
        'INSERT INTO users (name, email, password_hash) VALUES ($1, $2, $3) RETURNING id, name, email, role, avatar',
        [name, email.toLowerCase(), passwordHash]
      );
      
      const user = result.rows[0];

      // Generate token
      const token = signToken(user);

      // Set cookie (optional, but good practice for SPA)
      res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      });

      // Send welcome email (fire and forget)
      sendEmail(user.email, 'welcome', { name: user.name }).catch(console.error);

      res.status(201).json({
        message: 'Registration successful',
        token,
        user
      });
    } catch (err) {
      next(err);
    }
  },

  // Login
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' });
      }

      // Find user
      const result = await pool.query('SELECT * FROM users WHERE email = $1', [email.toLowerCase()]);
      const user = result.rows[0];

      if (!user) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      // Check password
      const isMatch = await bcrypt.compare(password, user.password_hash);
      if (!isMatch) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      // Generate token
      const token = signToken(user);

      // Set cookie
      res.cookie('jwt', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        maxAge: 7 * 24 * 60 * 60 * 1000
      });

      // Remove password hash from response
      delete user.password_hash;

      res.json({
        message: 'Login successful',
        token,
        user
      });
    } catch (err) {
      next(err);
    }
  },

  // Logout
  async logout(req, res, next) {
    try {
      res.cookie('jwt', 'logout', {
        httpOnly: true,
        expires: new Date(Date.now() + 10 * 1000)
      });
      res.json({ message: 'Logged out successfully' });
    } catch (err) {
      next(err);
    }
  },

  // Get current user (verify token)
  async getMe(req, res, next) {
    try {
      // req.user is set by requireAuth middleware
      const result = await pool.query('SELECT id, name, email, role, avatar, bio, is_verified, created_at FROM users WHERE id = $1', [req.user.id]);
      
      if (result.rows.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      
      res.json({ user: result.rows[0] });
    } catch (err) {
      next(err);
    }
  },

  // Forgot password
  async forgotPassword(req, res, next) {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      // Find user
      const result = await pool.query('SELECT id, name, email FROM users WHERE email = $1', [email.toLowerCase()]);
      const user = result.rows[0];

      if (!user) {
        // Return 200 to prevent email enumeration
        return res.json({ message: 'If that email is registered, a password reset link has been sent.' });
      }

      // Generate token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetTokenHash = crypto.createHash('sha256').update(resetToken).digest('hex');
      
      // Token expires in 1 hour
      const expiresAt = new Date(Date.now() + 60 * 60 * 1000);

      // Save token in database
      await pool.query(
        'INSERT INTO password_resets (user_id, token, expires_at) VALUES ($1, $2, $3)',
        [user.id, resetTokenHash, expiresAt]
      );

      // Create reset URL
      const resetUrl = `${process.env.BASE_URL || 'http://localhost:3000'}/reset-password.html?token=${resetToken}`;

      // Send email
      try {
        await sendEmail(user.email, 'passwordReset', { name: user.name, resetUrl });
        res.json({ message: 'If that email is registered, a password reset link has been sent.' });
      } catch (err) {
        console.error('Email error:', err);
        // Delete the token if email fails
        await pool.query('DELETE FROM password_resets WHERE token = $1', [resetTokenHash]);
        res.status(500).json({ error: 'There was an error sending the email. Please try again later.' });
      }
    } catch (err) {
      next(err);
    }
  },

  // Reset password
  async resetPassword(req, res, next) {
    try {
      const { token, newPassword } = req.body;
      if (!token || !newPassword) {
        return res.status(400).json({ error: 'Token and new password are required' });
      }

      const resetTokenHash = crypto.createHash('sha256').update(token).digest('hex');

      // Find valid token
      const result = await pool.query(
        'SELECT user_id FROM password_resets WHERE token = $1 AND expires_at > NOW()',
        [resetTokenHash]
      );

      if (result.rows.length === 0) {
        return res.status(400).json({ error: 'Invalid or expired reset token' });
      }

      const userId = result.rows[0].user_id;

      // Hash new password
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash(newPassword, salt);

      // Update password
      await pool.query('UPDATE users SET password_hash = $1 WHERE id = $2', [passwordHash, userId]);

      // Delete all reset tokens for this user
      await pool.query('DELETE FROM password_resets WHERE user_id = $1', [userId]);

      res.json({ message: 'Password reset successful. You can now log in.' });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = authController;
