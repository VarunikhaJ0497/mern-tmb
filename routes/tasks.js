const express = require('express');
const Task = require('../models/Task');
const auth = require('../middleware/auth');
const router = express.Router();

// GET all tasks
router.get('/', auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

// CREATE task
router.post('/', auth, async (req, res) => {
  const task = new Task({
    userId: req.user.id,
    title: req.body.title,
    description: req.body.description,
    status: 'pending'
  });
  await task.save();
  res.json(task);
});

// ✅ UPDATE task (FINISH)
router.put('/:id', auth, async (req, res) => {
  const task = await Task.findOne({
    _id: req.params.id,
    userId: req.user.id
  });

  if (!task) return res.status(404).json({ message: 'Task not found' });

  task.status = req.body.status || task.status;
  await task.save();

  res.json(task);
});

// DELETE task
router.delete('/:id', auth, async (req, res) => {
  await Task.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id
  });
  res.json({ message: 'Deleted' });
});

module.exports = router;
