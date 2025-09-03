import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useUser } from '@clerk/clerk-react';
import './Blog.css';

function Blog() {
  const { user } = useUser();
  const [blogs, setBlogs] = useState([]);
  const [newBlog, setNewBlog] = useState({ title: '', content: '' });

  useEffect(() => {
    axios.get('http://localhost:5000/api/blogs')
      .then(res => setBlogs(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/blogs', {
      ...newBlog,
      authorId: user.id,
    });
    setNewBlog({ title: '', content: '' });
    const res = await axios.get('http://localhost:5000/api/blogs');
    setBlogs(res.data);
  };

  const handleLike = async (id) => {
    await axios.post(`http://localhost:5000/api/blogs/${id}/like`, {
      userId: user.id,
    });
    const res = await axios.get('http://localhost:5000/api/blogs');
    setBlogs(res.data);
  };

  const handleDelete = async (id) => {
  await axios.delete(`http://localhost:5000/api/blogs/${id}`, {
    data: { userId: user.id },
  });
  const res = await axios.get('http://localhost:5000/api/blogs');
  setBlogs(res.data);
};

const handleComment = async (id, text) => {
  await axios.post(`http://localhost:5000/api/blogs/${id}/comment`, {
    userId: user.id,
    text,
  });
  const res = await axios.get('http://localhost:5000/api/blogs');
  setBlogs(res.data);
};

  return (
    
    <div className="blog-container">
        <div className="blog-intro">
  <h1 className="intro-title">Your Journey Matters</h1>
  <p className="intro-subtitle">
    Share your story of growth, challenges, and wins. Inspire others by posting how you're improving day by day. 🌱✨
  </p>
</div>

      <div className="create-post">
        <h1>Create Blog</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={newBlog.title}
            onChange={(e) => setNewBlog({ ...newBlog, title: e.target.value })}
            required
          />
          <textarea
            placeholder="What's on your mind?"
            value={newBlog.content}
            onChange={(e) => setNewBlog({ ...newBlog, content: e.target.value })}
            rows={3}
            required
          />
          <button type="submit">Post</button>
        </form>
      </div>

      <div className="feed">
        <h2>All Blogs</h2>
        {blogs.map(blog => (
          <div key={blog._id} className="blog-card">
            <div className="blog-header">
              <strong>{blog.title}</strong>
              <span className="author-id">ID: {blog.authorId}</span>
            </div>
            <p className="blog-content">{blog.content}</p>
            <button className="like-button" onClick={() => handleLike(blog._id)}>
              ❤️ {blog.likes.length || 0}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Blog;
