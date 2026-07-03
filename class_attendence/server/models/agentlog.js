module.exports = (sequelize, DataTypes) => {
  const AgentLog = sequelize.define('AgentLog', {
    agent_name: { type: DataTypes.STRING, allowNull: false },
    input_summary: { type: DataTypes.JSONB, allowNull: false },
    output_summary: { type: DataTypes.JSONB, allowNull: false },
    tokens_used: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 }
  }, { underscored: true, timestamps: true, createdAt: 'created_at', updatedAt: false });

  return AgentLog;
};