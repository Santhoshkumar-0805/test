const express = require('express');
const router = express.Router();
const { agentRateLimiter } = require('../middleware/rateLimitMiddleware');
const { analyzeAttendance, generateAlert, generateReport, evaluateLeave, chatSupport } = require('../controllers/agentController');

router.post('/analyze', agentRateLimiter, analyzeAttendance);
router.post('/alert', agentRateLimiter, generateAlert);
router.post('/report', agentRateLimiter, generateReport);
router.post('/leave-eval', agentRateLimiter, evaluateLeave);
router.post('/chat', agentRateLimiter, chatSupport);

module.exports = router;
