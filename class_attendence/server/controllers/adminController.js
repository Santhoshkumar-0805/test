const { School, User, Class } = require('../models');

const createSchool = async (req, res, next) => {
  try {
    const school = await School.create(req.body);
    res.status(201).json(school);
  } catch (error) {
    next(error);
  }
};

const listSchools = async (req, res, next) => {
  try {
    const schools = await School.findAll();
    res.json(schools);
  } catch (error) {
    next(error);
  }
};

const updateSchool = async (req, res, next) => {
  try {
    const school = await School.findByPk(req.params.id);
    if (!school) return res.status(404).json({ message: 'School not found' });
    await school.update(req.body);
    res.json(school);
  } catch (error) {
    next(error);
  }
};

const deleteSchool = async (req, res, next) => {
  try {
    const school = await School.findByPk(req.params.id);
    if (!school) return res.status(404).json({ message: 'School not found' });
    await school.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const user = await User.create({ ...req.body, password_hash: req.body.password });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

const listUsers = async (req, res, next) => {
  try {
    const users = await User.findAll({ attributes: ['id', 'name', 'email', 'role', 'school_id', 'created_at'] });
    res.json(users);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (req.body.password) req.body.password_hash = req.body.password;
    await user.update(req.body);
    res.json(user);
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    await user.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

const createClass = async (req, res, next) => {
  try {
    const schoolId = req.user.role === 'SchoolAdmin' ? req.user.school_id : req.body.school_id;
    const classRecord = await Class.create({ ...req.body, school_id: schoolId });
    res.status(201).json(classRecord);
  } catch (error) {
    next(error);
  }
};

const listClasses = async (req, res, next) => {
  try {
    const where = req.user.role === 'SchoolAdmin' ? { school_id: req.user.school_id } : undefined;
    const classes = await Class.findAll({ where });
    res.json(classes);
  } catch (error) {
    next(error);
  }
};

const updateClass = async (req, res, next) => {
  try {
    const classRecord = await Class.findByPk(req.params.id);
    if (!classRecord) return res.status(404).json({ message: 'Class not found' });
    await classRecord.update(req.body);
    res.json(classRecord);
  } catch (error) {
    next(error);
  }
};

const deleteClass = async (req, res, next) => {
  try {
    const classRecord = await Class.findByPk(req.params.id);
    if (!classRecord) return res.status(404).json({ message: 'Class not found' });
    await classRecord.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = { createSchool, listSchools, updateSchool, deleteSchool, createUser, listUsers, updateUser, deleteUser, createClass, listClasses, updateClass, deleteClass };
