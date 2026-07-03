const jwt = require('jsonwebtoken');

const generateToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role, school_id: user.school_id }, process.env.JWT_SECRET, { expiresIn: '8h' });
};

module.exports = { generateToken };
