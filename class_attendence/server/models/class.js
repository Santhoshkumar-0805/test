module.exports = (sequelize, DataTypes) => {
  const Class = sequelize.define('Class', {
    name: { type: DataTypes.STRING, allowNull: false },
    grade: { type: DataTypes.STRING, allowNull: false },
    section: { type: DataTypes.STRING, allowNull: true },
    teacher_id: { type: DataTypes.INTEGER, allowNull: true },
    school_id: { type: DataTypes.INTEGER, allowNull: false }
  }, { underscored: true, timestamps: true, createdAt: 'created_at', updatedAt: false });

  Class.associate = (models) => {
    Class.belongsTo(models.User, { foreignKey: 'teacher_id', as: 'teacher' });
    Class.belongsTo(models.School, { foreignKey: 'school_id', as: 'school' });
    Class.hasMany(models.Student, { foreignKey: 'class_id', as: 'students' });
    Class.hasMany(models.Attendance, { foreignKey: 'class_id', as: 'attendances' });
  };

  return Class;
};