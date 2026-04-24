const express = require('express');
const cors = require('cors');
const hierarchyRoutes = require('./routes/hierarchyRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/', hierarchyRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found', status: 'error' });
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📍 API endpoint: POST http://localhost:${PORT}/bfhl`);
  console.log(`💚 Health check: GET http://localhost:${PORT}/health\n`);
});
