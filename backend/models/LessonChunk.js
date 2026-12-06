const mongoose = require('mongoose');

const chunkSchema = new mongoose.Schema(
  {
    course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true, index: true },
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true, index: true },
    lessonTitle: { type: String, default: '' },
    source: { type: String, enum: ['pdf', 'topic'], required: true },
    text: { type: String, required: true },
    position: { type: Number, default: 0 },
    embedding: { type: [Number], required: true, select: false }, // hidden unless asked for
  },
  { timestamps: true }
);

module.exports = mongoose.model('LessonChunk', chunkSchema);