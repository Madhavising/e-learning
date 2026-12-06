const path = require('path');
const LessonChunk = require('../../models/LessonChunk');
const { chat, embed } = require('../../utils/ollama');
const { extractPdfText, chunkText, cosine } = require('../../utils/text');

const BACKEND_ROOT = path.join(__dirname, '..', '..');

// Reads a lesson's PDF and topics, then stores their embeddings in MongoDB
const indexLesson = async (lesson) => {
  const parts = [];

  if (lesson.pdfUrl) {
    const text = await extractPdfText(path.join(BACKEND_ROOT, lesson.pdfUrl));
    chunkText(text).forEach((t) => parts.push({ source: 'pdf', text: t }));
  }
  (lesson.topics || []).forEach((t) =>
    parts.push({ source: 'topic', text: `${t.title}. ${t.description || ''}`.trim() })
  );

  if (parts.length === 0) {
    await LessonChunk.deleteMany({ lesson: lesson._id });
    return 0;
  }

  // Embed first, so a failure doesn't wipe the old index
  const vectors = await embed(parts.map((p) => `${lesson.title}. ${p.text}`));

  await LessonChunk.deleteMany({ lesson: lesson._id });
  await LessonChunk.insertMany(
    parts.map((p, i) => ({
      course: lesson.course,
      lesson: lesson._id,
      lessonTitle: lesson.title,
      source: p.source,
      text: p.text,
      embedding: vectors[i],
      position: i,
    }))
  );

  return parts.length;
};

// Finds the chunks most similar to the question
const retrieve = async (courseId, question, k = 5) => {
  const [queryVector] = await embed([question]);

  const chunks = await LessonChunk.find({ course: courseId })
    .select('lesson lessonTitle source text embedding')
    .lean();

  return chunks
    .map((c) => ({ ...c, score: cosine(queryVector, c.embedding) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(({ embedding, ...rest }) => rest);
};

// Answers a student's question using only the course material
const answerQuestion = async (courseId, question) => {
  const hits = await retrieve(courseId, question, 5);

  if (hits.length === 0) {
    return {
      answer: 'This course has no indexed material yet. Ask your admin to index the lessons.',
      sources: [],
    };
  }

  const context = hits
    .map(
      (h, i) =>
        `[${i + 1}] (${h.lessonTitle}, ${h.source === 'pdf' ? 'lesson PDF' : 'topic'})\n${h.text}`
    )
    .join('\n\n');

  const reply = await chat({
    messages: [
      {
        role: 'system',
        content:
          'You are a study assistant for an online course. Answer ONLY using the numbered context. ' +
          'Cite sources like [1]. If the context does not contain the answer, say you do not know ' +
          'and suggest which lesson to review. Be concise.',
      },
      { role: 'user', content: `Context:\n${context}\n\nQuestion: ${question}` },
    ],
  });

  return {
    answer: reply.content,
    sources: hits.map((h, i) => ({
      n: i + 1,
      lessonId: h.lesson,
      lessonTitle: h.lessonTitle,
      source: h.source,
      excerpt: h.text.slice(0, 160),
    })),
  };
};

// Full readable text of one lesson (used by the quiz agent's tool)
const getLessonText = async (lesson) => {
  const topics = (lesson.topics || [])
    .map((t) => `- ${t.title}: ${t.description || ''}`)
    .join('\n');

  let pdf = '';
  if (lesson.pdfUrl) pdf = await extractPdfText(path.join(BACKEND_ROOT, lesson.pdfUrl));

  return `Lesson: ${lesson.title}\nTopics:\n${topics}\n\nPDF text:\n${pdf.slice(0, 6000)}`;
};

module.exports = { indexLesson, answerQuestion, getLessonText };