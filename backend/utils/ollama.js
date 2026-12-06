const AppError = require('./AppError');

const BASE = process.env.OLLAMA_URL || 'http://localhost:11434';
const CHAT_MODEL = process.env.OLLAMA_CHAT_MODEL || 'llama3.1:8b';
const EMBED_MODEL = process.env.OLLAMA_EMBED_MODEL || 'nomic-embed-text';

const post = async (path, body) => {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch {
    throw new AppError('The AI service is not running. Start Ollama and try again.', 503);
  }

  const json = await res.json();
  if (!res.ok) throw new AppError(json.error || 'AI request failed', 502);
  return json;
};

// Chat with the local model. Pass tools to let the model call functions.
const chat = async ({ messages, tools }) => {
  const json = await post('/api/chat', {
    model: CHAT_MODEL,
    messages,
    tools,
    stream: false,
    options: { temperature: 0.2 },
  });
  return json.message;
};

// Turn text into vectors (one per input)
const embed = async (inputs) => {
  const json = await post('/api/embed', { model: EMBED_MODEL, input: inputs });
  return json.embeddings;
};

module.exports = { chat, embed };