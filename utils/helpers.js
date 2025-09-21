// Helper utilities
const crypto = require('crypto');

const generateId = (prefix = 'ID') => {
  return `${prefix}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
};

const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

module.exports = {
  generateId,
  formatCurrency,
  // Add more helper functions here
};