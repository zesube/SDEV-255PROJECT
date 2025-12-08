const express = require('express');
require('dotenv').config();
const connectDB = require('./db/connect');

const User = require('.models/User');
const Course = require('.models/Course');
const Work = require('.models/Work');

const app = express();

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
connectDB(process.env.MONGO_URI);

// Route to create a course
app.post('/courses', async (req, res) => {
  try {
    const course = new Course(req.body);
    await course.save();
    res.status(201).json(course);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Health check route (optional, helps test connection)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));

