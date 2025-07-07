const dotenv = require('dotenv');
const express = require('express');
const cors = require('cors');
const { Configuration, OpenAIApi } = require('openai');

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Log environment variables (for debugging)
console.log('Environment Variables:');
console.log('- PORT:', process.env.PORT);
console.log('- NODE_ENV:', process.env.NODE_ENV);
console.log('- OPENAI_API_KEY:', process.env.OPENAI_API_KEY ? 'Set' : 'Not set');

// Initialize OpenAI
let openai;
try {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not set in environment variables');
  }
  
  const configuration = new Configuration({
    apiKey: process.env.OPENAI_API_KEY,
  });
  openai = new OpenAIApi(configuration);
  console.log('OpenAI initialized successfully');
} catch (error) {
  console.error('Error initializing OpenAI:', error.message);
  process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
const router = express.Router();

// Test endpoint
router.get('/test', (req, res) => {
  console.log('Test endpoint hit');
  res.json({ 
    success: true, 
    message: 'Backend is running!',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Chat endpoint
router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        success: false,
        error: 'Message is required and must be a string'
      });
    }
    
    console.log('Received chat request:', { messageLength: message.length });
    
    const completion = await openai.createChatCompletion({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful pet care assistant. Provide concise and accurate information about pet care.'
        },
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    });
    
    const botResponse = completion.data.choices[0]?.message?.content || 'I am not sure how to respond to that.';
    
    res.json({
      success: true,
      message: botResponse,
      model: 'gpt-3.5-turbo',
      timestamp: new Date().toISOString()
    });
    
  } catch (error) {
    console.error('Error in chat endpoint:', error.message);
    
    // More detailed error handling
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      console.error('Error response data:', error.response.data);
      console.error('Error status:', error.response.status);
      console.error('Error headers:', error.response.headers);
      
      return res.status(error.response.status || 500).json({
        success: false,
        error: 'Error from OpenAI API',
        message: error.response.data?.error?.message || 'Unknown error from OpenAI',
        type: error.response.data?.error?.type
      });
    } else if (error.request) {
      // The request was made but no response was received
      console.error('No response received:', error.request);
      return res.status(504).json({
        success: false,
        error: 'No response from OpenAI API',
        message: 'The request was made but no response was received'
      });
    } else {
      // Something happened in setting up the request that triggered an Error
      console.error('Error setting up request:', error.message);
      return res.status(500).json({
        success: false,
        error: 'Request setup error',
        message: error.message
      });
    }
  }
});

// Use the router for /api routes
app.use('/api', router);

// 404 handler for /api routes
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint not found'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  server.close(() => process.exit(1));
});

// Handle process termination
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully');
  server.close(() => {
    console.log('Process terminated');
    process.exit(0);
  });
});
