const rateLimit = require('express-rate-limit');

const agentRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 20,
  message: { message: 'Too many agent requests, please wait a minute' },
  standardHeaders: true,
  legacyHeaders: false
});

module.exports = { agentRateLimiter };