const { callModel } = require('./agentClient');
const { logAgentCall } = require('./logAgentCall');

const chat = async ({ userMessage, context = {} }) => {
  try {
    const systemPrompt = 'You are a helpful school attendance assistant. Answer questions from students and parents about attendance policies, leave procedures, and individual attendance status in a friendly, supportive tone.';
    const prompt = `User question: ${userMessage}. Context: ${JSON.stringify(context)}`;
    const response = await callModel({ prompt, systemPrompt, temperature: 0.65 });
    const reply = response.output?.[0]?.content?.[0]?.text?.trim() || 'I am here to help with attendance information.';
    await logAgentCall({ agent_name: 'Student Support Agent', input_summary: { userMessage, context }, output_summary: { reply }, tokens_used: response.usage?.total_tokens || 0 });
    return reply;
  } catch (error) {
    await logAgentCall({ agent_name: 'Student Support Agent', input_summary: { userMessage, context }, output_summary: { error: error.message }, tokens_used: 0 });
    return 'Sorry, I could not answer your question at this time. Please try again later.';
  }
};

module.exports = { chat };
