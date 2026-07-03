module.exports = (sequelize, DataTypes) => {
  const Student = sequelize.define('Student', {
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    class_id: { type: DataTypes.INTEGER, allowNull: false },
    parent_id: { type: DataTypes.INTEGER, allowNull: true },
    roll_number: { type: DataTypes.STRING, allowNull: true },
    school_id: { type: DataTypes.INTEGER, allowNull: false }
  }, { underscored: true, timestamps: true, createdAt: 'created_at', updatedAt: false });

  Student.associate = (models) => {
    Student.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
    Student.belongsTo(models.Class, { foreignKey: 'class_id', as: 'class' });
    Student.belongsTo(models.User, { foreignKey: 'parent_id', as: 'parent' });
    Student.hasMany(models.Attendance, { foreignKey: 'student_id', as: 'attendances' });
    Student.hasMany(models.LeaveRequest, { foreignKey: 'student_id', as: 'leaveRequests' });
  };

  return Student;
};