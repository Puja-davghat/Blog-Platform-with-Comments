require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const { apiLimiter } = require('./server/middleware/rateLimiter');
const errorHandler = require('./server/middleware/errorHandler');

// Import Routes
const authRoutes = require('./server/routes/auth');
// TODO: Import other routes in subsequent phases
// const postRoutes = require('./server/routes/posts');
// const userRoutes = require('./server/routes/users');
// const courseRoutes = require('./server/routes/courses');
// const serviceRoutes = require('./server/routes/services');
// const adminRoutes = require('./server/routes/admin');
// const miscRoutes = require('./server/routes/misc');

const app = express();
const PORT = process.env.PORT || 3000;

// Security & Utility Middleware
app.use(cors({
  origin: process.env.BASE_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '/')));

// Apply general rate limit to all API routes
app.use('/api', apiLimiter);

// API Routes
app.use('/api/auth', authRoutes);
// app.use('/api/posts', postRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/courses', courseRoutes);
// app.use('/api/services', serviceRoutes);
// app.use('/api/admin', adminRoutes);
// app.use('/api/misc', miscRoutes);

// Fallback route for frontend SPA routing (if using history API in the future, 
// though currently hash-based or manual JS routing is used, it's good practice)
app.get('*', (req, res) => {
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ error: 'API endpoint not found' });
  }
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Centralized Error Handler (must be the last middleware)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`[SERVER] Inkwell backend running on port ${PORT}`);
});
