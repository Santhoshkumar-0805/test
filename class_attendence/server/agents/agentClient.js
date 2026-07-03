const axios = require('axios');

const githubModelsEndpoint = process.env.GITHUB_MODELS_ENDPOINT;
const llmModelName = process.env.LLM_MODEL_NAME;
const patToken = process.env.GITHUB_PAT_TOKEN;

const callModel = async ({ prompt, systemPrompt, temperature = 0.7 }) => {
  const url = `${githubModelsEndpoint}/v1/models/${llmModelName}/responses`;
  const payload = {
    model: llmModelName,
    input: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: prompt }
    ],
    temperature
  };

  const response = await axios.post(url, payload, {
    headers: {
      Authorization: `Bearer ${patToken}`,
      'Content-Type': 'application/json'
    }
  });

  return response.data;
};

module.exports = { callModel };
