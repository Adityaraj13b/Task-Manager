const express = require("express");
const router = express.Router();

// example in-memory data
let tasks = [];
let id = 1;

// CREATE task
router.post("/", (req, res) => {
  const { title, description, priority, dueDate } = req.body;

  const task = {
    id: id++,
    title,
    description,
    priority,
    dueDate,
    status: "Pending",
  };

  tasks.push(task);

  res.status(201).json(task);
});

// GET all tasks
router.get("/", (req, res) => {
  res.json(tasks);
});
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter((task) => task.id !== id);

  res.json({ message: "Task deleted successfully" });
});
router.put("/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.map((task) => {
    if (task.id === id) {
      task.status = task.status === "Pending" ? "Completed" : "Pending";
    }
    return task;
  });

  res.json({ message: "Task updated", tasks });
});
router.put("/edit/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title, description } = req.body;

  tasks = tasks.map((task) => {
    if (task.id === id) {
      task.title = title || task.title;
      task.description = description || task.description;
    }
    return task;
  });

  res.json({ message: "Task updated successfully", tasks });
});
module.exports = router;