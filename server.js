const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load the secret password from .env file
dotenv.config();

const app = express();
app.use(express.json());

// ==========================================
// PILLAR 2: THE BRIDGE (Connecting to MongoDB)
// ==========================================
const MONGO_URI = process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
  .then(() => console.log("🧠 Nervous System Connected to Database (MongoDB)"))
  .catch((err) => console.error("Connection failed:", err));

// ==========================================
// PILLAR 1: THE BLUEPRINT (Designing the Schema)
// ==========================================
const taskSchema = new mongoose.Schema({
  title: { 
    type: String, 
    required: [true, "Syntactic Validation: 'title' is required"], 
    trim: true 
  },
  status: { 
    type: String, 
    enum: ['complete', 'in-progress', 'pending'], // Semantic Validation
    default: 'pending' 
  }
}, { timestamps: true }); // Automatically adds createdAt & updatedAt

// Create the Mongoose Model
const Task = mongoose.model('Task', taskSchema);

// ==========================================
// PILLAR 3: THE ACTION (CRUD Operations)
// ==========================================

// CREATE = HTTP POST = MongoDB .save()
app.post('/api/tasks', async (req, res) => {
  try {
    const task = new Task({ title: req.body.title, status: req.body.status });
    const savedTask = await task.save();
    res.status(201).json({ success: true, data: savedTask });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// READ ALL = HTTP GET = MongoDB .find()
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json({ success: true, count: tasks.length, data: tasks });
  } catch (error) {
    res.status(500).json({ success: false, error: "Server Error" });
  }
});

// READ ONE = HTTP GET = MongoDB .findById()
app.get('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: "Task not found" });
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: "Invalid ID format" });
  }
});

// UPDATE = HTTP PUT = MongoDB .findByIdAndUpdate()
app.put('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true } // Returns updated doc & runs Gatekeeper rules
    );
    if (!task) return res.status(404).json({ success: false, error: "Task not found" });
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// DELETE = HTTP DELETE = MongoDB .findByIdAndDelete()
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, error: "Task not found" });
    res.status(204).send();
  } catch (error) {
    res.status(400).json({ success: false, error: "Invalid ID format" });
  }
});

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🧠 API running on http://localhost:${PORT}`);
});