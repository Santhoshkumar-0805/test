const express = require('express');
const router = express.Router();
const { authorizeRoles } = require('../middleware/authMiddleware');
const { submitLeaveRequest, getPendingLeaveRequests, decideLeaveRequest } = require('../controllers/leaveController');

router.post('/request', authorizeRoles('Parent'), submitLeaveRequest);
router.get('/pending', authorizeRoles('Teacher', 'SchoolAdmin', 'SuperAdmin'), getPendingLeaveRequests);
router.put('/:id/decision', authorizeRoles('SchoolAdmin', 'SuperAdmin'), decideLeaveRequest);

module.exports = router;
