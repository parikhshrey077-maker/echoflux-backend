// Portfolio model
const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  // Define your portfolio schema here
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', portfolioSchema);