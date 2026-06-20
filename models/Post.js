const mongoose = require('mongoose');

const CommentSchema = new mongoose.Schema({
  author: { type: String, required: true },
  text: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const PostSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // Support custom string IDs (p_1, p_2, etc.)
  title: { type: String, required: true },
  body: { type: String, required: true },
  authorId: { type: String, required: true, index: true },
  category: { type: String, required: true, index: true },
  tags: [{ type: String }],
  readTime: { type: String, required: true },
  likes: [{ type: String }],
  comments: [CommentSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', PostSchema);
