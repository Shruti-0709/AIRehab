const express = require('express');
const router = express.Router();
const Blog = require('../models/Blog');

// Get all blogs
router.get('/', async (req, res) => {
  const blogs = await Blog.find().sort({ createdAt: -1 });
  res.json(blogs);
});

// Create a new blog
router.post('/', async (req, res) => {
  const { title, content, authorId } = req.body;
  const blog = new Blog({ title, content, authorId });
  await blog.save();
  res.status(201).json(blog);
});

// Like a blog
router.post('/:id/like', async (req, res) => {
  const { userId } = req.body;
  const blog = await Blog.findById(req.params.id);
  if (!blog.likes.includes(userId)) {
    blog.likes.push(userId);
    await blog.save();
  }
  res.json(blog);
});

// Delete a blog post (only by owner)
router.delete('/:id', async (req, res) => {
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Post not found' });

  const { userId } = req.body;
  if (blog.authorId !== userId)
    return res.status(403).json({ message: 'Unauthorized' });

  await blog.deleteOne();
  res.json({ message: 'Post deleted' });
});

// Add a comment to a blog post
router.post('/:id/comment', async (req, res) => {
  const { userId, text } = req.body;
  const blog = await Blog.findById(req.params.id);
  if (!blog) return res.status(404).json({ message: 'Post not found' });

  blog.comments.push({ userId, text });
  await blog.save();

  res.status(201).json(blog);
});


// Delete a comment from a blog post
router.delete('/:blogId/comments/:commentId', async (req, res) => {
  const { blogId, commentId } = req.params;
  const { userId } = req.body;

  const blog = await Blog.findById(blogId);
  if (!blog) return res.status(404).json({ message: 'Blog not found' });

  const comment = blog.comments.id(commentId);
  if (!comment) return res.status(404).json({ message: 'Comment not found' });

  if (comment.userId !== userId)
    return res.status(403).json({ message: 'Unauthorized to delete this comment' });

  comment.remove();
  await blog.save();

  res.json({ message: 'Comment deleted', blog });
});


module.exports = router;
