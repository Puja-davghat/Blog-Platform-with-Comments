const mongoose = require('mongoose');

const EnrollmentSchema = new mongoose.Schema({
  courseId: { type: String, required: true },
  courseTitle: { type: String, required: true },
  username: { type: String, required: true, index: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Enrollment', EnrollmentSchema);
