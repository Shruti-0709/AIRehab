const mongoose = require('mongoose');



const blogSchema = new mongoose.Schema({
  title: String,
  content: String,
  authorId: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
  likes: [String],
});

module.exports = mongoose.model('Blog', blogSchema);
