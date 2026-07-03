const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true, validate: { isEmail: true } },
    password_hash: { type: DataTypes.STRING, allowNull: false },
    role: { type: DataTypes.ENUM('SuperAdmin', 'SchoolAdmin', 'Teacher', 'Student', 'Parent'), allowNull: false },
    school_id: { type: DataTypes.INTEGER, allowNull: true }
  }, { underscored: true, timestamps: true, createdAt: 'created_at', updatedAt: false });

  User.associate = (models) => {
    User.belongsTo(models.School, { foreignKey: 'school_id', as: 'school' });
    User.hasMany(models.Attendance, { foreignKey: 'marked_by', as: 'markedAttendance' });
    User.hasMany(models.Notification, { foreignKey: 'user_id', as: 'notifications' });
    User.hasMany(models.Student, { foreignKey: 'parent_id', as: 'children' });
  };

  User.beforeCreate(async (user) => {
    if (user.password_hash) {
      const salt = await bcrypt.genSalt(10);
      user.password_hash = await bcrypt.hash(user.password_hash, salt);
    }
  });

  User.prototype.validatePassword = async function (password) {
    return bcrypt.compare(password, this.password_hash);
  };

  return User;
};