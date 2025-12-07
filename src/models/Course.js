const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true},
        description: { type: String, default: '', trim: true},
        subject: { type: String, required: true, trim: true},
        credits: { type: Number, required: true, min: 0}
    },
    { timestamps: true}
);

module.exports = mongoose.model('Course', courseSchema);