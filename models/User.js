const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, index: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true, index: true },
  mobile: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, default: 'Reader' },
  bio: { type: String, default: '' },
  bookmarks: [{ type: String }], // Array of post IDs
  joinedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
