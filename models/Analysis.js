// Analysis model
const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema({
  // Define your analysis schema here
}, { timestamps: true });

module.exports = mongoose.model('Analysis', analysisSchema);