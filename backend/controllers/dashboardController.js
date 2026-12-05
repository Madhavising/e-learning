const User = require("../models/User");
const Course = require("../models/Course");
const Test = require("../models/Test");
const Attempt = require("../models/Attempt");
const Enrollment = require("../models/Enrollment");
const asyncHandler = require("../utils/asyncHandler");

// GET /api/dashboard/admin
const getAdminDashboard = asyncHandler(async (req, res) => {
  const [
    students,
    courses,
    tests,
    attempts,
    recentEnrollments,
    recentSubmissions,
  ] = await Promise.all([
    User.countDocuments({ role: "student" }),
    Course.countDocuments(),
    Test.countDocuments(),
    Attempt.countDocuments(),
    Enrollment.find()
      .sort({ enrolledAt: -1 })
      .limit(5)
      .populate("student", "name email")
      .populate("course", "title"),
    Attempt.find()
      .sort({ submittedAt: -1 })
      .limit(5)
      .populate("student", "name")
      .populate("test", "title"),
  ]);

  res.json({
    success: true,
    data: {
      stats: { students, courses, tests, attempts },
      recentEnrollments,
      recentSubmissions,
    },
  });
});

// GET /api/dashboard/student
const getStudentDashboard = asyncHandler(async (req, res) => {
  const enrollments = (
    await Enrollment.find({ student: req.user._id })
      .populate(
        "course",
        "title slug description thumbnail duration price status",
      )
      .sort({ enrolledAt: -1 })
  ).filter((e) => e.course); // skip enrollments whose course was deleted

  // Progress per course = tests attempted / total active tests in that course
  const progress = await Promise.all(
    enrollments.map(async (e) => {
      const activeTestIds = await Test.find({
        course: e.course._id,
        isActive: true,
      }).distinct("_id");
      const totalTests = activeTestIds.length;
      const attempted = await Attempt.countDocuments({
        student: req.user._id,
        test: { $in: activeTestIds },
      });
      return {
        enrolledAt: e.enrolledAt,
        course: e.course,
        totalTests,
        attempted,
        progressPercent:
          totalTests === 0 ? 0 : Math.round((attempted / totalTests) * 100),
      };
    }),
  );

  const attempts = await Attempt.find({ student: req.user._id });
  const averageScore =
    attempts.length === 0
      ? 0
      : Math.round(
          attempts.reduce((sum, a) => sum + a.percentage, 0) / attempts.length,
        );

  res.json({
    success: true,
    data: {
      enrolledCourses: enrollments.length,
      testsTaken: attempts.length,
      averageScore,
      progress,
    },
  });
});

module.exports = { getAdminDashboard, getStudentDashboard };
