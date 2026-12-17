const todoServices = require("../services/todoServices.js");

exports.createTodo = async (req, res) => {
  try {
    const newTodo = await todoServices.createTodo(req);

    res.status(201).json({
      message: "New todo added",
      data: newTodo.rows[0]
    })
  } catch (err) {
    console.error(err.message);
  }
}

exports.getAllTodos = async (req, res) => {
  try {
    let allTodos = await todoServices.getAllTodos();

    res.status(200).json({
      message: "Todos fetched",
      data: allTodos.rows
    })
  } catch (err) {
    console.error(err.message);
  }
}

exports.getTodo = async (req, res) => {
  try {
    const todo = await todoServices.getTodo(req);

    res.json({
      message: "Todo fetched",
      data: todo.rows
    });
  } catch (err) {
    console.error(err.message);
  }
}

exports.updateTodo = async (req, res) => {
  try {
    const result = await todoServices.updateTodo(req);
    res.json({
      message: "Todo is updated",
      data: result.rows[0]
    });
  } catch (err) {
    console.error(err.message);
  }
}

exports.deleteTodo = async (req, res) => {
  try {
    const result = await todoServices.deleteTodo(req);

    res.json({
      message: "Todo deleted successfully",
      data: result.rows[0]
    });
  } catch (err) {
    console.error(err.message);
  }
}
