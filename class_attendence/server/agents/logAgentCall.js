const { AgentLog } = require('../models');

const logAgentCall = async ({ agent_name, input_summary, output_summary, tokens_used = 0 }) => {
  await AgentLog.create({ agent_name, input_summary, output_summary, tokens_used });
};

module.exports = { logAgentCall };
