const { callModel } = require('./agentClient');
const { logAgentCall } = require('./logAgentCall');

const analyzeAttendance = async ({ attendanceId, attendanceData }) => {
  try {
    const systemPrompt = 'You are an attendance analysis expert. Analyze student attendance data and identify patterns, streaks of absences, and overall trends. Provide structured insights.';
    const prompt = attendanceData
      ? `Analyze this attendance batch: ${JSON.stringify(attendanceData)}.`
      : `Analyze attendance for record id: ${attendanceId}. Provide summary of risk levels.`;

    const response = await callModel({ prompt, systemPrompt, temperature: 0.2 });
    const output = response.output?.[0]?.content?.[0]?.text || JSON.stringify(response);
    const summary = { raw: output, risk: output.includes('High') ? 'High' : output.includes('Medium') ? 'Medium' : 'Low' };

    await logAgentCall({ agent_name: 'Attendance Analyzer Agent', input_summary: { attendanceId, attendanceData }, output_summary: summary, tokens_used: response.usage?.total_tokens || 0 });
    return summary;
  } catch (error) {
    await logAgentCall({ agent_name: 'Attendance Analyzer Agent', input_summary: { attendanceId, attendanceData }, output_summary: { error: error.message }, tokens_used: 0 });
    return { risk: 'Low', raw: 'Unable to analyze attendance at this time.' };
  }
};

module.exports = { analyzeAttendance };
