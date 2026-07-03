module.exports = (sequelize, DataTypes) => {
  const LeaveRequest = sequelize.define('LeaveRequest', {
    student_id: { type: DataTypes.INTEGER, allowNull: false },
    parent_id: { type: DataTypes.INTEGER, allowNull: false },
    from_date: { type: DataTypes.DATEONLY, allowNull: false },
    to_date: { type: DataTypes.DATEONLY, allowNull: false },
    reason: { type: DataTypes.TEXT, allowNull: false },
    status: { type: DataTypes.ENUM('Pending', 'Approved', 'Rejected', 'Review'), allowNull: false, defaultValue: 'Pending' },
    agent_recommendation: { type: DataTypes.JSONB, allowNull: true }
  }, { underscored: true, timestamps: true, createdAt: 'created_at', updatedAt: false });

  LeaveRequest.associate = (models) => {
    LeaveRequest.belongsTo(models.Student, { foreignKey: 'student_id', as: 'student' });
    LeaveRequest.belongsTo(models.User, { foreignKey: 'parent_id', as: 'parent' });
  };

  return LeaveRequest;
};