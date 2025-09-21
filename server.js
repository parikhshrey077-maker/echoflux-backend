// EchoFlux AI Backend Server

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const http = require('http');
const socketIo = require('socket.io');
const cron = require('node-cron');
const mongoose = require('mongoose');
require('dotenv').config();

// Import routes
const stockRoutes = require('./routes/stocks');
const portfolioRoutes = require('./routes/portfolio');
const aiRoutes = require('./routes/ai');
const tradingRoutes = require('./routes/trading');

const app = express();
const server = http.createServer(app);

// Set port to 5001 explicitly
const PORT = 5001;

// Middleware setup
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/stocks', stockRoutes);
app.use('/api/portfolio', portfolioRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/trading', tradingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Start server with error handling
server.listen(PORT, () => {
  console.log(`🚀 EchoFlux AI Backend Server Running on port ${PORT}!`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please free it or use another port.`);
  }
});

module.exports = { app, server };
