'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('attendances', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      student_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'students', key: 'id' }, onDelete: 'CASCADE', onUpdate: 'CASCADE' },
      class_id: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'classes', key: 'id' }, onDelete: 'CASCADE', onUpdate: 'CASCADE' },
      date: { type: Sequelize.DATEONLY, allowNull: false },
      status: { type: Sequelize.ENUM('Present', 'Absent', 'Late', 'Excused'), allowNull: false },
      marked_by: { type: Sequelize.INTEGER, allowNull: false, references: { model: 'users', key: 'id' }, onDelete: 'SET NULL', onUpdate: 'CASCADE' },
      created_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('attendances');
    await queryInterface.sequelize.query('DROP TYPE IF EXISTS "enum_attendances_status";');
  }
};