const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const AppError = require('../utils/AppError');
const asyncHandler = require('../utils/asyncHandler');
const { isValidEmail, requireFields } = require('../utils/validators');

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  requireFields(req.body, ['name', 'email', 'password']);

  const { name, email, password } = req.body;

  if (!isValidEmail(email)) throw new AppError('Invalid email format', 400);
  if (password.length < 6) throw new AppError('Password must be at least 6 characters', 400);

  // Role is always "student". Users cannot make themselves admins.
  const user = await User.create({ name, email, password, role: 'student' });

  res.status(201).json({
    success: true,
    token: generateToken(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  requireFields(req.body, ['email', 'password']);

  const user = await User.findOne({ email: req.body.email.toLowerCase() }).select('+password');

  // Same message for wrong email or wrong password (prevents guessing emails)
  if (!user || !(await user.comparePassword(req.body.password))) {
    throw new AppError('Invalid email or password', 401);
  }

  res.json({
    success: true,
    token: generateToken(user),
    user: { id: user._id, name: user.name, email: user.email, role: user.role },
  });
});

// GET /api/auth/me
const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, user: req.user });
});

module.exports = { register, login, getMe };