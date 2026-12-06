const Lesson = require('../models/Lesson');
const Enrollment = require('../models/Enrollment');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { isValidId } = require('../utils/validators');
const { indexLesson, answerQuestion } = require('../services/ai/rag');
const { draftQuiz } = require('../services/ai/quizAgent');

// POST /api/ai/lessons/:lessonId/index (admin)
const indexOneLesson = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.lessonId)) throw new AppError('Invalid lesson ID', 400);

  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) throw new AppError('Lesson not found', 404);

  const chunks = await indexLesson(lesson);
  res.json({ success: true, data: [{ lesson: lesson.title, chunks }] });
});

// POST /api/ai/courses/:courseId/index (admin): indexes every lesson in the course
const indexAllLessons = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.courseId)) throw new AppError('Invalid course ID', 400);

  const lessons = await Lesson.find({ course: req.params.courseId }).sort({ order: 1 });

  const data = [];
  for (const lesson of lessons) {
    data.push({ lesson: lesson.title, chunks: await indexLesson(lesson) });
  }

  res.json({ success: true, data });
});

// POST /api/ai/courses/:courseId/ask (student, enrolled)
const askCourse = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.courseId)) throw new AppError('Invalid course ID', 400);

  const question = String(req.body.question || '').trim();
  if (!question) throw new AppError('Please enter a question', 400);
  if (question.length > 500) throw new AppError('Question must be 500 characters or fewer', 400);

  const enrolled = await Enrollment.findOne({ student: req.user._id, course: req.params.courseId });
  if (!enrolled) throw new AppError('You must be enrolled to use the course assistant', 403);

  const result = await answerQuestion(req.params.courseId, question);
  res.json({ success: true, data: result });
});

// POST /api/ai/lessons/:lessonId/quiz-draft (admin): drafts only, nothing is saved
const generateQuizDraft = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.lessonId)) throw new AppError('Invalid lesson ID', 400);

  const lesson = await Lesson.findById(req.params.lessonId);
  if (!lesson) throw new AppError('Lesson not found', 404);

  const count = Math.min(Math.max(Number(req.body.count) || 5, 1), 10);
  const draft = await draftQuiz(lesson, count);

  res.json({ success: true, data: draft });
});

module.exports = { indexOneLesson, indexAllLessons, askCourse, generateQuizDraft };