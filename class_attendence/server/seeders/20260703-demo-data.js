'use strict';
const bcrypt = require('bcryptjs');

module.exports = {
  async up(queryInterface) {
    const passwordHash = await bcrypt.hash('Pass123!', 10);

    const [school] = await queryInterface.bulkInsert('schools', [{ name: 'Sunrise Academy', address: '123 Learning Ln', contact_email: 'info@sunrise.edu', created_at: new Date() }], { returning: true });

    const users = [
      { name: 'Super Admin', email: 'superadmin@school.com', password_hash: passwordHash, role: 'SuperAdmin', school_id: school.id, created_at: new Date() },
      { name: 'School Admin', email: 'schooladmin@school.com', password_hash: passwordHash, role: 'SchoolAdmin', school_id: school.id, created_at: new Date() },
      { name: 'Teacher', email: 'teacher@school.com', password_hash: passwordHash, role: 'Teacher', school_id: school.id, created_at: new Date() },
      { name: 'Parent', email: 'parent@school.com', password_hash: passwordHash, role: 'Parent', school_id: school.id, created_at: new Date() },
      { name: 'Student', email: 'student@school.com', password_hash: passwordHash, role: 'Student', school_id: school.id, created_at: new Date() }
    ];

    const insertedUsers = await queryInterface.bulkInsert('users', users, { returning: true });

    const teacher = insertedUsers.find((u) => u.email === 'teacher@school.com');
    const parent = insertedUsers.find((u) => u.email === 'parent@school.com');
    const studentUser = insertedUsers.find((u) => u.email === 'student@school.com');

    const classes = await queryInterface.bulkInsert('classes', [{ name: 'Math 101', grade: '5', section: 'A', teacher_id: teacher.id, school_id: school.id, created_at: new Date() }], { returning: true });
    const classRecord = classes[0];

    await queryInterface.bulkInsert('students', [{ user_id: studentUser.id, class_id: classRecord.id, parent_id: parent.id, roll_number: 'A01', school_id: school.id, created_at: new Date() }], {});

    await queryInterface.bulkInsert('attendances', [
      { student_id: 1, class_id: classRecord.id, date: '2026-07-01', status: 'Present', marked_by: teacher.id, created_at: new Date() },
      { student_id: 1, class_id: classRecord.id, date: '2026-07-02', status: 'Absent', marked_by: teacher.id, created_at: new Date() },
      { student_id: 1, class_id: classRecord.id, date: '2026-07-03', status: 'Late', marked_by: teacher.id, created_at: new Date() }
    ], {});

    await queryInterface.bulkInsert('notifications', [{ user_id: parent.id, message: 'Welcome to the attendance portal. Your child is being monitored closely.', type: 'Info', is_read: false, created_at: new Date() }], {});

    await queryInterface.bulkInsert('leave_requests', [{ student_id: 1, parent_id: parent.id, from_date: '2026-07-10', to_date: '2026-07-12', reason: 'Family trip', status: 'Pending', agent_recommendation: { recommendation: 'Review', reason: 'Attendance is within acceptable range.', currentAttendance: 66.7 }, created_at: new Date() }], {});
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('leave_requests', null, {});
    await queryInterface.bulkDelete('notifications', null, {});
    await queryInterface.bulkDelete('attendances', null, {});
    await queryInterface.bulkDelete('students', null, {});
    await queryInterface.bulkDelete('classes', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('schools', null, {});
  }
};
