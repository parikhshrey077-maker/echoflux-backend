// Database configuration
const mongoose = require('mongoose');
const logger = require('../utils/logger');

// Add your database configuration here
module.exports = {
  connect: async () => {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      logger.info('Connected to MongoDB');
    } catch (error) {
      logger.error('MongoDB connection error:', error);
    }
  }
};