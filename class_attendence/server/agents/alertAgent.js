const { callModel } = require('./agentClient');
const { logAgentCall } = require('./logAgentCall');

const generateAlert = async ({ student, attendanceSummary }) => {
  try {
    const systemPrompt = 'You are a school communication assistant. Generate empathetic, concise, and actionable alert messages for parents/guardians when their child\'s attendance drops below acceptable thresholds.';
    const prompt = `Student: ${student?.user?.name || 'Student'} (${student?.user?.email || 'unknown'}) with attendance summary: ${JSON.stringify(attendanceSummary)}. Generate an alert message.`;

    const response = await callModel({ prompt, systemPrompt, temperature: 0.5 });
    const message = response.output?.[0]?.content?.[0]?.text?.trim() || 'Attendance alert generated.';
    await logAgentCall({ agent_name: 'Alert & Notification Agent', input_summary: { student: student?.user?.name, attendanceSummary }, output_summary: { message }, tokens_used: response.usage?.total_tokens || 0 });
    return message;
  } catch (error) {
    await logAgentCall({ agent_name: 'Alert & Notification Agent', input_summary: { student: student?.user?.name, attendanceSummary }, output_summary: { error: error.message }, tokens_used: 0 });
    return 'We noticed an attendance concern and will follow up with you shortly.';
  }
};

module.exports = { generateAlert };
