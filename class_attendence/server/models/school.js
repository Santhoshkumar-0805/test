module.exports = (sequelize, DataTypes) => {
  const School = sequelize.define('School', {
    name: { type: DataTypes.STRING, allowNull: false },
    address: { type: DataTypes.TEXT, allowNull: true },
    contact_email: { type: DataTypes.STRING, allowNull: true }
  }, { underscored: true, timestamps: true, createdAt: 'created_at', updatedAt: false });

  School.associate = (models) => {
    School.hasMany(models.User, { foreignKey: 'school_id', as: 'users' });
    School.hasMany(models.Class, { foreignKey: 'school_id', as: 'classes' });
    School.hasMany(models.Student, { foreignKey: 'school_id', as: 'students' });
  };

  return School;
};