const mongoose = require('mongoose');

const workSchema = new mongoose.Schema(
  {
    taskName: { type: String, required: true },
    dueDate: Date,
    status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Work', workSchema);

