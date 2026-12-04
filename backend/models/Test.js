const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema({
  questionText: { type: String, required: true, trim: true },
  options: {
    type: [String],
    validate: {
      validator: (arr) => arr.length >= 2,
      message: 'Each question needs at least 2 options',
    },
  },
  correctOptionIndex: {
    type: Number,
    required: true,
    select: false,   // hidden from every normal query
  },
});

const testSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
    title: { type: String, required: true, trim: true, maxlength: 150 },
    description: { type: String, default: '' },
    durationMinutes: { type: Number, required: true, min: 1 },
    questions: {
      type: [questionSchema],
      validate: {
        validator: (arr) => arr.length >= 1,
        message: 'A test needs at least 1 question',
      },
    },
    isActive: { type: Boolean, default: true },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

// Make sure every correctOptionIndex points to a real option
testSchema.pre('validate', function (next) {
  for (const q of this.questions) {
    if (q.correctOptionIndex < 0 || q.correctOptionIndex >= q.options.length) {
      return next(new Error(`Correct answer index is invalid for: "${q.questionText}"`));
    }
  }
  next();
});

module.exports = mongoose.model('Test', testSchema);