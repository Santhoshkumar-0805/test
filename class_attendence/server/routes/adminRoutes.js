const express = require('express');
const router = express.Router();
const { authorizeRoles } = require('../middleware/authMiddleware');
const adminController = require('../controllers/adminController');

router.post('/schools', authorizeRoles('SuperAdmin'), adminController.createSchool);
router.get('/schools', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.listSchools);
router.put('/schools/:id', authorizeRoles('SuperAdmin'), adminController.updateSchool);
router.delete('/schools/:id', authorizeRoles('SuperAdmin'), adminController.deleteSchool);

router.post('/users', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.createUser);
router.get('/users', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.listUsers);
router.put('/users/:id', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.updateUser);
router.delete('/users/:id', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.deleteUser);

router.post('/classes', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.createClass);
router.get('/classes', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.listClasses);
router.put('/classes/:id', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.updateClass);
router.delete('/classes/:id', authorizeRoles('SuperAdmin', 'SchoolAdmin'), adminController.deleteClass);

module.exports = router;
