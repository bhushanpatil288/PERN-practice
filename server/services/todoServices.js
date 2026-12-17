const pool = require("../db/db.js");

exports.createTodo = async (req) => {
  return await pool.query(
    "INSERT INTO todos (description) VALUES($1) RETURNING *",
    [req.body.description]
  );
}

exports.getAllTodos = async () => {
  return await pool.query(
    "SELECT * FROM todos"
  );
}

exports.getTodo = async (req) => {
  return await pool.query(
    `SELECT * FROM todos
    WHERE id = $1`,
    [ req.params.id ]
  )
}

exports.updateTodo = async (req) => {
  return await pool.query(
    `UPDATE todos SET description = $1
    WHERE id = $2 RETURNING *`,
    [ req.body.description, req.params.id ]
  )
}

exports.deleteTodo = async (req) => {
  return await pool.query(
    `DELETE FROM todos
    WHERE id = $1 RETURNING *`,
    [ req.params.id ]
  )
}
