const { callModel } = require('./agentClient');
const { logAgentCall } = require('./logAgentCall');

const generateReport = async ({ statistics }) => {
  try {
    const systemPrompt = 'You are a school report writer. Given attendance statistics, generate a clear, professional attendance report suitable for school administration.';
    const prompt = `Create a markdown report using these statistics: ${JSON.stringify(statistics)}.`;

    const response = await callModel({ prompt, systemPrompt, temperature: 0.3 });
    const report = response.output?.[0]?.content?.[0]?.text?.trim() || 'Attendance report could not be generated.';
    await logAgentCall({ agent_name: 'Report Generation Agent', input_summary: { statistics }, output_summary: { report }, tokens_used: response.usage?.total_tokens || 0 });
    return report;
  } catch (error) {
    await logAgentCall({ agent_name: 'Report Generation Agent', input_summary: { statistics }, output_summary: { error: error.message }, tokens_used: 0 });
    return 'Unable to generate report at this time.';
  }
};

module.exports = { generateReport };
