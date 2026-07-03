const { Attendance, Student, Class, User, School } = require('../models');
const analyzerAgent = require('../agents/analyzerAgent');
const alertAgent = require('../agents/alertAgent');
const { Notification } = require('../models');

const markAttendance = async (req, res, next) => {
  try {
    const { student_id, class_id, date, status } = req.body;
    const attendance = await Attendance.create({ student_id, class_id, date, status, marked_by: req.user.id });
    const summary = await analyzerAgent.analyzeAttendance({ attendanceId: attendance.id });
    if (summary?.risk === 'High') {
      const student = await Student.findByPk(student_id, { include: [{ model: User, as: 'user' }, { model: User, as: 'parent' }] });
      if (student?.parent) {
        const message = await alertAgent.generateAlert({ student, attendanceSummary: summary });
        await Notification.create({ user_id: student.parent.id, message, type: 'AttendanceAlert' });
      }
    }
    res.status(201).json({ attendance, summary });
  } catch (error) {
    next(error);
  }
};

const getStudentAttendance = async (req, res, next) => {
  try {
    const studentId = parseInt(req.params.id, 10);
    const student = await Student.findByPk(studentId);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    const attendance = await Attendance.findAll({ where: { student_id: studentId }, order: [['date', 'DESC']] });
    res.json({ attendance });
  } catch (error) {
    next(error);
  }
};

const getClassAttendance = async (req, res, next) => {
  try {
    const classId = parseInt(req.params.id, 10);
    const attendances = await Attendance.findAll({ where: { class_id: classId }, include: [{ model: Student, as: 'student', include: [{ model: User, as: 'user' }] }] });
    res.json({ attendances });
  } catch (error) {
    next(error);
  }
};

const getSchoolReport = async (req, res, next) => {
  try {
    const schoolId = parseInt(req.params.schoolId, 10);
    const students = await Student.findAll({ where: { school_id: schoolId }, include: [{ model: User, as: 'user' }] });
    const totalStudents = students.length;
    const attendance = await Attendance.findAll({ include: [{ model: Student, as: 'student', where: { school_id: schoolId } }] });
    const statusCounts = attendance.reduce((acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    }, {});
    res.json({ totalStudents, statusCounts, attendanceCount: attendance.length });
  } catch (error) {
    next(error);
  }
};

module.exports = { markAttendance, getStudentAttendance, getClassAttendance, getSchoolReport };
