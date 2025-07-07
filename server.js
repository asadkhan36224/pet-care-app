const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5001;

// Enable detailed logging
const morgan = require('morgan');
app.use(morgan('dev'));

// Enable CORS for all routes
app.use(cors());

// Parse JSON bodies
app.use(express.json());

// Simple test endpoint
app.get('/api/test', (req, res) => {
  console.log('Test endpoint hit');
  res.json({ 
    status: 'success',
    message: 'Server is running!',
    timestamp: new Date().toISOString()
  });
});

// Chat endpoint with mock response
app.post('/api/chat', (req, res) => {
  console.log('Chat endpoint hit');
  console.log('Request body:', req.body);
  
  // Mock response for now
  res.json({
    status: 'success',
    message: 'This is a mock response. OpenAI integration will be added later.',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Endpoint not found'
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error'
  });
});

// Start the server
const server = app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Handle server errors
server.on('error', (error) => {
  console.error('Server error:', error);
});

// Handle process termination
process.on('SIGINT', () => {
  console.log('Shutting down server...');
  server.close(() => {
    console.log('Server stopped');
    process.exit(0);
  });
});
