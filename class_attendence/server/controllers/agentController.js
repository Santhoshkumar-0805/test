const analyzerAgent = require('../agents/analyzerAgent');
const alertAgent = require('../agents/alertAgent');
const reportAgent = require('../agents/reportAgent');
const leaveEvalAgent = require('../agents/leaveEvalAgent');
const supportChatAgent = require('../agents/supportChatAgent');

const analyzeAttendance = async (req, res, next) => {
  try {
    const result = await analyzerAgent.analyzeAttendance(req.body);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const generateAlert = async (req, res, next) => {
  try {
    const result = await alertAgent.generateAlert(req.body);
    res.json({ message: result });
  } catch (error) {
    next(error);
  }
};

const generateReport = async (req, res, next) => {
  try {
    const report = await reportAgent.generateReport(req.body);
    res.json({ report });
  } catch (error) {
    next(error);
  }
};

const evaluateLeave = async (req, res, next) => {
  try {
    const evaluation = await leaveEvalAgent.evaluateLeave(req.body);
    res.json(evaluation);
  } catch (error) {
    next(error);
  }
};

const chatSupport = async (req, res, next) => {
  try {
    const response = await supportChatAgent.chat(req.body);
    res.json({ response });
  } catch (error) {
    next(error);
  }
};

module.exports = { analyzeAttendance, generateAlert, generateReport, evaluateLeave, chatSupport };
