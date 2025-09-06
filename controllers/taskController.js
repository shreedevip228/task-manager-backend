const Task = require("../models/Task");

// Create task
// Create task(s)
const createTask = async (req, res) => {
  try {
    if (Array.isArray(req.body)) {
      // Bulk insert
      const tasks = await Task.insertMany(req.body, { ordered: false });
      return res.status(201).json(tasks);
    } else {
      // Single insert
      const task = new Task(req.body);
      await task.save();
      return res.status(201).json(task);
    }
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to create task(s)", details: err.message });
  }
};


// Get tasks
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find().lean();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks", details: err.message });
  }
};

// Update task
const updateTask = async (req, res) => {
  try {
    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ error: "Task not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update task", details: err.message });
  }
};

// Toggle complete/incomplete
const toggleTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    task.completed = !task.completed;
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle task", details: err.message });
  }
};

// Delete task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ error: "Task not found" });
    res.json({ message: "Task deleted", task });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete task", details: err.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
  toggleTask
};
