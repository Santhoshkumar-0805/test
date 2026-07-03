module.exports = (sequelize, DataTypes) => {
  const Attendance = sequelize.define('Attendance', {
    student_id: { type: DataTypes.INTEGER, allowNull: false },
    class_id: { type: DataTypes.INTEGER, allowNull: false },
    date: { type: DataTypes.DATEONLY, allowNull: false },
    status: { type: DataTypes.ENUM('Present', 'Absent', 'Late', 'Excused'), allowNull: false },
    marked_by: { type: DataTypes.INTEGER, allowNull: false }
  }, { underscored: true, timestamps: true, createdAt: 'created_at', updatedAt: false });

  Attendance.associate = (models) => {
    Attendance.belongsTo(models.Student, { foreignKey: 'student_id', as: 'student' });
    Attendance.belongsTo(models.Class, { foreignKey: 'class_id', as: 'class' });
    Attendance.belongsTo(models.User, { foreignKey: 'marked_by', as: 'markedBy' });
  };

  return Attendance;
};