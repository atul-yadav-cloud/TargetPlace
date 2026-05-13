const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  starReward: { type: Number, required: true },
  duration: { type: String, required: true }, // e.g., "2 days"
  status: { 
    type: String, 
    enum: ['open', 'occupied', 'completed', 'released'], 
    default: 'open' 
  },
  creator: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
}, { timestamps: true });

module.exports = mongoose.model('Task', TaskSchema);