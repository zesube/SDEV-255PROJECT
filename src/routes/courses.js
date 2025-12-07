const express = require('express');
const Course = require('../models/Course');
const router = express.Router();

// GET /api/courses -> list all 
router.get('/', async (req, res) => {
    const courses = await Course.find().sort({ createdAt: -1 });
    res.json(courses);
});

// POST /api/courses -> create
router.post('/', async (req, res) => {
    try {
        const { name, description, subject, credits } = req.body;
        const course = await Course.create({ name, description, subject, credits});
        res.status(201).json(course);
    } catch (err) {
        res.status(400).json({ error: err.message});
    }
});

// PUT /api/courses/:id -> full update
router.put('/:id', async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true}
        );
        if (!course) return res.status(404).json({ error: 'Not found' });
        res.json(course);
    } catch (err) {
        res.status(400).json({ error: err.message});
    }
});

//PATCH /api/courses/:id -> partial update
router.patch('/:id', async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(
            req.params.id, 
            { $set: req.body},
            { new: true, runValidators: true }
        );
        if (!course) return res.status(404).json({ error: 'Not found' });
        res.json(course);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// DELETE /api/course/:id -> remove 
router.delete('/:id', async (req, res) => {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: 'Not found' });
    res.json({ deleted: course._id });
});

module.exports = router;