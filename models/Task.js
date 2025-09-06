const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  completed: { type: Boolean, default: false },
  dueDate: { type: Date },
  priority: { 
    type: String, 
    enum: ["Low", "Medium", "High", "Urgent"], 
    default: "Medium" 
  },
  category: { type: String, default: "General" },
  tags: [String],
  repeat: { 
    type: String, 
    enum: ["None", "Daily", "Weekly", "Monthly"], 
    default: "None" 
  },
  status: { 
    type: String, 
    enum: ["Pending", "InProgress", "Completed"], 
    default: "Pending" 
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Task", taskSchema);
