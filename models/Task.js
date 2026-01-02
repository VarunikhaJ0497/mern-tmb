const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  title: String,
  description: String,
  status: { type: String, default: 'pending' }
});

module.exports = mongoose.model('Task', TaskSchema);
