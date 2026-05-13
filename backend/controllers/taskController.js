const Task = require('../models/Task');
const User = require('../models/User');

// 1. Create Task
exports.createTask = async (req, res) => {
  try {
    const { title, description, starReward, duration } = req.body;
    const newTask = new Task({
      title, description, starReward, duration,
      creator: req.user.id
    });
    await newTask.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

// 2. Accept Task (Escrow Logic)
exports.acceptTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (task.status !== 'open') return res.status(400).json({ msg: 'Task already occupied' });

    const creator = await User.findById(task.creator);
    if (creator.starBalance < task.starReward) {
      return res.status(400).json({ msg: 'Creator has insufficient stars' });
    }

    // Lock stars from Creator
    creator.starBalance -= task.starReward;
    creator.lockedStars += task.starReward;
    await creator.save();

    // Update Task
    task.status = 'occupied';
    task.doer = req.user.id;
    await task.save();

    res.json({ msg: 'Task accepted and stars locked', task });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

// 3. Release Stars (Final Payment)
exports.releaseStars = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (task.status !== 'occupied') return res.status(400).json({ msg: 'Cannot release stars now' });

    const creator = await User.findById(task.creator);
    const doer = await User.findById(task.doer);

    // Transfer from Locked to Doer's Balance
    creator.lockedStars -= task.starReward;
    doer.starBalance += task.starReward;

    await creator.save();
    await doer.save();

    task.status = 'released';
    await task.save();

    res.json({ msg: 'Payment released successfully' });
  } catch (err) {
    res.status(500).send('Server Error');
  }
};

// 4. Get All Open Tasks
exports.getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find().populate('creator', 'name');
    res.json(tasks);
  } catch (err) {
    res.status(500).send('Server Error');
  }
};