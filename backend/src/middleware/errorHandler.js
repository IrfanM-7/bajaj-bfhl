/**
 * Global error handling middleware
 */
function errorHandler(err, req, res, next) {
  console.error('Unhandled error:', err);

  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An error occurred',
    status: 'error'
  });
}

module.exports = errorHandler;
