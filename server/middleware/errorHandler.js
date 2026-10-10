/**
 * Central error handler — catches all unhandled errors from routes.
 * Must be registered LAST in Express middleware chain.
 */
function errorHandler(err, req, res, _next) {
  console.error(`[ERROR] ${req.method} ${req.originalUrl}:`, err.message || err);

  // Multer file-size error
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'File too large. Maximum size is 5 MB.' });
  }

  // Validation errors (express-validator / zod)
  if (err.name === 'ValidationError' || err.status === 422) {
    return res.status(422).json({ error: err.message, details: err.details || undefined });
  }

  // PostgreSQL unique constraint violation
  if (err.code === '23505') {
    return res.status(409).json({ error: 'Duplicate entry. This record already exists.' });
  }

  // PostgreSQL foreign key violation
  if (err.code === '23503') {
    return res.status(400).json({ error: 'Referenced record does not exist.' });
  }

  const status = err.status || err.statusCode || 500;
  const message = status === 500 ? 'Internal server error.' : (err.message || 'Something went wrong.');

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
