const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { isValidId, requireFields } = require('../utils/validators');

// POST /api/courses (admin)
const createCourse = asyncHandler(async (req, res) => {
  requireFields(req.body, ['title', 'description']);

 const course = await Course.create({
  title: req.body.title,
  slug: req.body.slug,
  description: req.body.description,
  thumbnail: req.body.thumbnail || '',
  price: req.body.price || 0,
  duration: req.body.duration || '',
  status: req.body.status || 'active',
  createdBy: req.user._id,
});

  res.status(201).json({ success: true, data: course });
});

// GET /api/courses
// Admin sees all courses. Students see only active courses.
const getCourses = asyncHandler(async (req, res) => {
  const filter = req.user.role === 'admin' ? {} : { status: 'active' };
  const courses = await Course.find(filter).sort({ createdAt: -1 });

  res.json({ success: true, count: courses.length, data: courses });
});

// GET /api/courses/:id
const getCourseById = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const course = await Course.findById(req.params.id);
  if (!course) throw new AppError('Course not found', 404);

  // Students cannot view inactive courses
  if (req.user.role === 'student' && course.status !== 'active') {
    throw new AppError('Course not found', 404);
  }

  res.json({ success: true, data: course });
});

// PUT /api/courses/:id (admin): edit a course, or enable/disable it
const updateCourse = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

const allowed = ['title', 'slug', 'description', 'thumbnail', 'price', 'duration', 'status'];
  const updates = {};
  allowed.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  const course = await Course.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });
  if (!course) throw new AppError('Course not found', 404);

  res.json({ success: true, data: course });
});

// DELETE /api/courses/:id (admin)
const deleteCourse = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) throw new AppError('Course not found', 404);

  // Remove enrollments that belonged to this course
  await Enrollment.deleteMany({ course: course._id });

  res.json({ success: true, message: 'Course deleted' });
});

// GET /api/courses/:id/students (admin)
const getCourseStudents = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const enrollments = await Enrollment.find({ course: req.params.id })
    .populate('student', 'name email')
    .sort({ enrolledAt: -1 });

  res.json({ success: true, count: enrollments.length, data: enrollments });
});

// POST /api/courses/:id/enroll (student)
const enrollInCourse = asyncHandler(async (req, res) => {
  if (!isValidId(req.params.id)) throw new AppError('Invalid course ID', 400);

  const course = await Course.findById(req.params.id);
  if (!course || course.status !== 'active') {
    throw new AppError('Course not available for enrollment', 404);
  }

  // Check for duplicate enrollment before creating
  const existing = await Enrollment.findOne({ student: req.user._id, course: course._id });
  if (existing) throw new AppError('You are already enrolled in this course', 409);

  const enrollment = await Enrollment.create({
    student: req.user._id,
    course: course._id,
  });

  res.status(201).json({ success: true, message: 'Enrolled successfully', data: enrollment });
});

// GET /api/courses/my/enrollments (student)
const getMyEnrollments = asyncHandler(async (req, res) => {
  const enrollments = await Enrollment.find({ student: req.user._id })
    .populate('course', 'title description thumbnail status')
    .sort({ enrolledAt: -1 });

  res.json({ success: true, count: enrollments.length, data: enrollments });
});


// GET /api/courses/slug/:slug (public)
const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug.toLowerCase() });

  // Only active courses are visible to the public
  if (!course || course.status !== 'active') {
    throw new AppError('Course not found', 404);
  }

  res.json({ success: true, data: course });
});

module.exports = {
  createCourse,
  getCourses,
  getCourseById,
  getCourseBySlug,
  updateCourse,
  deleteCourse,
  getCourseStudents,
  enrollInCourse,
  getMyEnrollments,
};