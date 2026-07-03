'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('agent_logs', {
      id: { allowNull: false, autoIncrement: true, primaryKey: true, type: Sequelize.INTEGER },
      agent_name: { type: Sequelize.STRING, allowNull: false },
      input_summary: { type: Sequelize.JSONB, allowNull: false },
      output_summary: { type: Sequelize.JSONB, allowNull: false },
      tokens_used: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      created_at: { allowNull: false, type: Sequelize.DATE, defaultValue: Sequelize.fn('NOW') }
    });
  },
  async down(queryInterface) {
    await queryInterface.dropTable('agent_logs');
  }
};