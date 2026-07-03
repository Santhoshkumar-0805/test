const { LeaveRequest, Student, User, Attendance } = require('../models');
const leaveEvalAgent = require('../agents/leaveEvalAgent');

const submitLeaveRequest = async (req, res, next) => {
  try {
    const { student_id, from_date, to_date, reason } = req.body;
    const student = await Student.findByPk(student_id, { include: [{ model: User, as: 'user' }, { model: User, as: 'parent' }] });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    if (student.parent_id !== req.user.id) return res.status(403).json({ message: 'Unauthorized parent' });

    const attendanceCount = await Attendance.count({ where: { student_id } });
    const absenceCount = await Attendance.count({ where: { student_id, status: 'Absent' } });
    const currentAttendance = attendanceCount === 0 ? 100 : ((attendanceCount - absenceCount) / attendanceCount) * 100;

    const evaluation = await leaveEvalAgent.evaluateLeave({ student, from_date, to_date, reason, currentAttendance });
    const leave = await LeaveRequest.create({ student_id, parent_id: req.user.id, from_date, to_date, reason, agent_recommendation: evaluation, status: 'Pending' });
    res.status(201).json({ leave, evaluation });
  } catch (error) {
    next(error);
  }
};

const getPendingLeaveRequests = async (req, res, next) => {
  try {
    const leaves = await LeaveRequest.findAll({ where: { status: 'Pending' }, include: [{ model: Student, as: 'student', include: [{ model: User, as: 'user' }] }, { model: User, as: 'parent' }] });
    res.json({ leaves });
  } catch (error) {
    next(error);
  }
};

const decideLeaveRequest = async (req, res, next) => {
  try {
    const leaveId = parseInt(req.params.id, 10);
    const { status } = req.body;
    const leave = await LeaveRequest.findByPk(leaveId);
    if (!leave) return res.status(404).json({ message: 'Leave request not found' });
    leave.status = status;
    await leave.save();
    res.json({ leave });
  } catch (error) {
    next(error);
  }
};

module.exports = { submitLeaveRequest, getPendingLeaveRequests, decideLeaveRequest };
