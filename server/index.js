const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const blogRoutes = require('./routes/blogRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb+srv://shrutishreya0709:rkMrCBblLOAqHhfR@cluster0.9tqgvf2.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// API Routes
app.use('/api/blogs', blogRoutes);

app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});

