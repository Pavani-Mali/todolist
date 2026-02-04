const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

const TASKS_FILE = "./tasks.json";

/* ---------- SAFETY: create file if missing ---------- */
if (!fs.existsSync(TASKS_FILE)) {
  fs.writeFileSync(TASKS_FILE, "[]");
}

/* ---------------- TASK APIs ---------------- */

// Get all tasks
app.get("/api/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(TASKS_FILE));
  res.json(tasks);
});

// Add task
app.post("/api/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(TASKS_FILE));

  const newTask = {
    id: Date.now(),
    title: req.body.title,
    dueTime: req.body.dueTime,
    completed: false
  };

  tasks.push(newTask);
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));

  res.status(201).json(newTask);
});

// Update task (mark complete / edit)
app.put("/api/tasks/:id", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(TASKS_FILE));

  const updatedTasks = tasks.map(task =>
    task.id == req.params.id ? { ...task, ...req.body } : task
  );

  fs.writeFileSync(TASKS_FILE, JSON.stringify(updatedTasks, null, 2));
  res.json({ message: "Task updated" });
});

// Delete task
app.delete("/api/tasks/:id", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(TASKS_FILE));
  const filteredTasks = tasks.filter(task => task.id != req.params.id);

  fs.writeFileSync(TASKS_FILE, JSON.stringify(filteredTasks, null, 2));
  res.json({ message: "Task deleted" });
});

/* ---------------- SERVER START ---------------- */

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
