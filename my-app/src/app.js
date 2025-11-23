const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();

// Middleware
app.use(helmet()); // Security headers
app.use(cors());   // Allow frontend requests
app.use(express.json()); // Parse JSON bodies

// Simple Health Check Route
app.get('/', (req, res) => {
  res.status(200).json({ message: 'Server is running!', timestamp: new Date() });
});

module.exports = app;