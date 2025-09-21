// Trade model
const mongoose = require('mongoose');

const tradeSchema = new mongoose.Schema({
  // Define your trade schema here
}, { timestamps: true });

module.exports = mongoose.model('Trade', tradeSchema);