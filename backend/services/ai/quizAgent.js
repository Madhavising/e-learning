const AppError = require('../../utils/AppError');
const { chat } = require('../../utils/ollama');
const { getLessonText } = require('./rag');

const TOOLS = [
  {
    type: 'function',
    function: {
      name: 'get_lesson_content',
      description: 'Returns the topics and PDF text of the lesson you are writing questions for.',
      parameters: { type: 'object', properties: {}, required: [] },
    },
  },
];

const parseQuestions = (text, max) => {
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    // Some models wrap the JSON in extra text. Pull out the object if so.
    const match = String(text).match(/\{[\s\S]*\}/);
    if (match) {
      try {
        data = JSON.parse(match[0]);
      } catch {
        data = null;
      }
    }
  }
  if (!data) throw new AppError('The AI returned an unexpected format. Please try again.', 502);

  const list = Array.isArray(data.questions) ? data.questions : [];
  const cleaned = list
    .map((q) => ({
      questionText: String(q.questionText || '').trim(),
      options: Array.isArray(q.options)
        ? q.options.map((o) => String(o).trim()).filter(Boolean)
        : [],
      correctOptionIndex: Number(q.correctOptionIndex),
    }))
    .filter(
      (q) =>
        q.questionText &&
        q.options.length >= 2 &&
        Number.isInteger(q.correctOptionIndex) &&
        q.correctOptionIndex >= 0 &&
        q.correctOptionIndex < q.options.length
    );

  if (cleaned.length === 0) {
    throw new AppError('No valid questions were generated. Please try again.', 502);
  }
  return cleaned.slice(0, max);
};

// Runs the agent for one lesson and returns draft questions (not saved yet)
const draftQuiz = async (lesson, count) => {
  const messages = [
    {
      role: 'system',
      content:
        'You write multiple-choice quiz questions for an online course. ' +
        'First call the get_lesson_content tool to read the material. ' +
        'Then reply with ONLY a JSON object in this shape: ' +
        '{"questions":[{"questionText":"...","options":["A","B","C","D"],"correctOptionIndex":0}]}. ' +
        'Use exactly 4 options per question, exactly one correct answer, and base every question on the material.',
    },
    { role: 'user', content: `Write ${count} questions for the lesson "${lesson.title}".` },
  ];

  let reply = null;
  for (let step = 0; step < 4; step++) {
    reply = await chat({ messages, tools: TOOLS });
    messages.push(reply);

    if (!reply.tool_calls || reply.tool_calls.length === 0) break;

    for (const call of reply.tool_calls) {
      const name = call.function?.name;
      const content =
        name === 'get_lesson_content' ? await getLessonText(lesson) : `Unknown tool: ${name}`;
      messages.push({ role: 'tool', content });
    }
  }

  const questions = parseQuestions(reply?.content || '', count);
  return { lesson: { id: lesson._id, title: lesson.title }, questions };
};

module.exports = { draftQuiz };