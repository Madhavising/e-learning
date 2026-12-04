const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const slugify = require('../utils/slugify');
const { isValidId, requireFields } = require('../utils/validators');

// Keeps only the fields an admin is allowed to set, with basic checks
const parseCourseBody = (body) => {
  const data = {};

  if (body.title !== undefined) data.title = String(body.title).trim();
  if (body.description !== undefined) data.description = String(body.description).trim();
  if (body.thumbnail !== undefined) data.thumbnail = String(body.thumbnail).trim();
  if (body.duration !== undefined) data.duration = String(body.duration).trim();
  if (body.status !== undefined) data.status = body.status;

  if (body.price !== undefined) {
    const price = Number(body.price);
    if (Number.isNaN(price) || price < 0) {
      throw new AppError('Price must be a number, 0 or more', 400);
    }
    data.price = price;
  }

  if (body.slug !== undefined) {
    const slug = slugify(body.slug);
    if (!slug) throw new AppError('Slug cannot be empty', 400);
    data.slug = slug;
  }

  return data;
};

// POST /api/courses (admin)
const createCourse = asyncHandler(async (req, res) => {
  requireFields(req.body, ['title', 'description']);

  // Slug comes from the typed slug, or from the title if none is typed
  const { slug, ...rest } = req.body;
  const data = parseCourseBody(rest);
  data.slug = slugify(slug || req.body.title);
  if (!data.slug) throw new AppError('Could not create a URL slug from the title', 400);

  data.status = data.status || 'active';
  data.createdBy = req.user._id;

  const course = await Course.create(data);
  res.status(201).json({ success: true, data: course });
});

// GET /api/courses (admin sees all, students see active only)
const getCourses = asyncHandler(async (req, res) => {
  const isAdmin = req.user.role === 'admin';
  const filter = isAdmin ? {} : { status: 'active' };

  const courses = await Course.find(filter).sort({ createdAt: -1 }).lean();

  // Admins also get the number of enrolled students per course
  if (isAdmin) {
    const counts = await Enrollment.aggregate([
      { $group: { _id: '$course', count: { $sum: 1 } } },
    ]);
    const countMap = new Map(counts.map((c) => [c._id.toString(), c.count]));
    courses.forEach((c) => {
      c.enrolledCount = countMap.get(c._id.toString()) || 0;
    });
  }

  res.json({ success: true, count: courses.length, data: courses });
});

// GET /api/courses/public (no login needed, used by the landing page)
const getPublicCourses = asyncHandler(async (req, res) => {
  const courses = await Course.find({ status: 'active' })
    .select('title slug description thumbnail price duration')
    .sort({ createdAt: -1 });

  res.json({ success: true, count: courses.length, data: courses });
});

// GET /api/courses/slug/:slug (no login needed)
const getCourseBySlug = asyncHandler(async (req, res) => {
  const course = await Course.findOne({ slug: req.params.slug.toLowerCase() });

  if (!course || course.status !== 'active') {
    throw new AppError('Course not found', 404);
  }

  res.json({ success: true, data: course });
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

  const updates = parseCourseBody(req.body);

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
    .populate('course', 'title slug description thumbnail price duration status')
    .sort({ enrolledAt: -1 });

  res.json({ success: true, count: enrollments.length, data: enrollments });
});

module.exports = {
  createCourse,
  getCourses,
  getPublicCourses,
  getCourseBySlug,
  getCourseById,
  updateCourse,
  deleteCourse,
  getCourseStudents,
  enrollInCourse,
  getMyEnrollments,
};