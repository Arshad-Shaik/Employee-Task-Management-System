const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();

const filePath = path.join(__dirname, "../data/tasks.json");

// GET all tasks
router.get("/", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(filePath));
  res.json(tasks);
});

// POST new task
router.post("/", (req, res) => {

  const tasks = JSON.parse(fs.readFileSync(filePath));

  const newTask = {
    id: Date.now(),
    title: req.body.title,
    description: req.body.description,
    employee: req.body.employee,
    priority: req.body.priority,
    status: req.body.status,
    dueDate: req.body.dueDate
  };

  tasks.push(newTask);

  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));

  res.status(201).json(newTask);

});

// PUT update task
router.put("/:id", (req, res) => {

  let tasks = JSON.parse(fs.readFileSync(filePath));

  tasks = tasks.map(task => {

    if (task.id == req.params.id) {

      return {
        ...task,
        ...req.body
      };

    }

    return task;

  });

  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));

  res.json({
    message: "Task updated successfully"
  });

});

// DELETE task
router.delete("/:id", (req, res) => {

  let tasks = JSON.parse(fs.readFileSync(filePath));

  tasks = tasks.filter(task => task.id != req.params.id);

  fs.writeFileSync(filePath, JSON.stringify(tasks, null, 2));

  res.json({
    message: "Task deleted successfully"
  });

});

module.exports = router;