const express = require("express");
const router = express.Router();
const pool = require("../db/db.js");

// create todo
router.post("/", async (req, res) => {
  try {
    const { description } = req.body;
    const newTodo = await pool.query(
      "INSERT INTO todos (description) VALUES($1) RETURNING *",
      [description]
    );

    res.status(201).json({
      message: "New todo added",
      data: newTodo.rows[0]
    })
  } catch (err) {
    console.err(err.message);
  }
})

// get all todo
router.get("/", async (req, res) => {
  try {
    let allTodos = await pool.query(
      "SELECT * FROM todos"
    );

    res.status(200).json({
      message: "Todos fetched",
      data: allTodos.rows
    })
  } catch (err) {
    console.error(err.message);
  }
})

// get a todo
router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const todo = await pool.query(
      `SELECT * FROM todos
      WHERE id = $1`,
      [ id ]
    )

    res.json({
      message: "Todo fetched",
      data: todo.rows
    });
  } catch (err) {
    console.error(err.message);
  }
})


// update a todo
router.put("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const { description } = req.body;
    const result = await pool.query(
      `UPDATE todos SET description = $1
      WHERE id = $2 RETURNING *`,
      [ description, id ]
    )

    res.json({
      message: "Todo is updated",
      data: result.rows[0]
    });
  } catch (err) {
    console.error(err.message);
  }
})

// delete a todo
router.delete("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const result = await pool.query(
      `DELETE FROM todos
      WHERE id = $1 RETURNING *`,
      [ id ]
    )

    res.json({
      message: "Todo deleted successfully",
      data: result.rows[0]
    });
  } catch (err) {
    console.error(err.message);
  }
})


module.exports = router;
