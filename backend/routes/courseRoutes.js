const express = require('express');
const {
  createCourse,
  getCourses,
  getCourseById,
  getCourseBySlug,
  updateCourse,
  deleteCourse,
  getCourseStudents,
  enrollInCourse,
  getMyEnrollments,
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Public: course details by slug (used by the static course pages)
router.get('/slug/:slug', getCourseBySlug);

// Every course route requires login
router.use(protect);

// Student: their own enrollments (placed before /:id so it isn't treated as an ID)
router.get('/my/enrollments', authorize('student'), getMyEnrollments);

// Shared list and details
router.get('/', getCourses);
router.get('/:id', getCourseById);

// Admin only
router.post('/', authorize('admin'), createCourse);
router.put('/:id', authorize('admin'), updateCourse);
router.delete('/:id', authorize('admin'), deleteCourse);
router.get('/:id/students', authorize('admin'), getCourseStudents);

// Student only
router.post('/:id/enroll', authorize('student'), enrollInCourse);



module.exports = router;