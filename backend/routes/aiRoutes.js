const express = require('express');
const {
  indexOneLesson,
  indexAllLessons,
  askCourse,
  generateQuizDraft,
} = require('../controllers/aiController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Student: course assistant
router.post('/courses/:courseId/ask', protect, authorize('student'), askCourse);

// Admin only from here down
router.use(protect, authorize('admin'));
router.post('/lessons/:lessonId/index', indexOneLesson);
router.post('/courses/:courseId/index', indexAllLessons);
router.post('/lessons/:lessonId/quiz-draft', generateQuizDraft);

module.exports = router;