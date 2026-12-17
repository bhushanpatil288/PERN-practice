const express = require("express");
const router = express.Router();
const pool = require("../db/db.js");
const {
  createTodo,
  getAllTodos,
  getTodo,
  updateTodo,
  deleteTodo
} = require("../controllers/todoController.js");

// create todo
router.post("/", createTodo)

// get all todo
router.get("/", getAllTodos);

// get a todo
router.get("/:id", getTodo)


// update a todo
router.put("/:id", updateTodo)

// delete a todo
router.delete("/:id", deleteTodo)


module.exports = router;
