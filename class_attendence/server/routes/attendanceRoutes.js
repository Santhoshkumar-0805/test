const express = require('express');
const router = express.Router();
const { authorizeRoles } = require('../middleware/authMiddleware');
const { markAttendance, getStudentAttendance, getClassAttendance, getSchoolReport } = require('../controllers/attendanceController');

router.post('/mark', authorizeRoles('Teacher'), markAttendance);
router.get('/student/:id', authorizeRoles('Teacher', 'SchoolAdmin', 'SuperAdmin', 'Parent', 'Student'), getStudentAttendance);
router.get('/class/:id', authorizeRoles('Teacher', 'SchoolAdmin', 'SuperAdmin'), getClassAttendance);
router.get('/report/:schoolId', authorizeRoles('SchoolAdmin', 'SuperAdmin'), getSchoolReport);

module.exports = router;
