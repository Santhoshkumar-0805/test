const { callModel } = require('./agentClient');
const { logAgentCall } = require('./logAgentCall');

const evaluateLeave = async ({ student, from_date, to_date, reason, currentAttendance }) => {
  try {
    const systemPrompt = 'You are a school attendance policy advisor. Evaluate student leave requests based on their current attendance percentage and history, and provide a recommendation with reasoning.';
    const prompt = `Evaluate the leave request for ${student?.user?.name || 'student'}, current attendance ${currentAttendance.toFixed(1)}%, from ${from_date} to ${to_date}, reason: ${reason}.`; 
    const response = await callModel({ prompt, systemPrompt, temperature: 0.4 });
    const output = response.output?.[0]?.content?.[0]?.text?.trim() || '';
    const recommendation = output.includes('Approve') ? 'Approve' : output.includes('Reject') ? 'Reject' : 'Review';
    const result = { recommendation, reason: output, currentAttendance };
    await logAgentCall({ agent_name: 'Leave Request Evaluator Agent', input_summary: { student: student?.user?.name, from_date, to_date, reason, currentAttendance }, output_summary: result, tokens_used: response.usage?.total_tokens || 0 });
    return result;
  } catch (error) {
    await logAgentCall({ agent_name: 'Leave Request Evaluator Agent', input_summary: { student: student?.user?.name, from_date, to_date, reason, currentAttendance }, output_summary: { error: error.message }, tokens_used: 0 });
    return { recommendation: 'Review', reason: 'Unable to evaluate leave request at this time.', currentAttendance };
  }
};

module.exports = { evaluateLeave };
