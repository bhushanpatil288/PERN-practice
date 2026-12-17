const todoServices = require("../services/todoServices.js");
const ApiResponse = require("../utils/ApiResponse.js");

exports.createTodo = async (req, res) => {
  try {
    const newTodo = await todoServices.createTodo(req);
    res.status(201).json(new ApiResponse(201, newTodo.rows[0], "New todo added"));
  } catch (err) {
    console.error(err.message);
  }
}

exports.getAllTodos = async (req, res) => {
  try {
    let allTodos = await todoServices.getAllTodos();
    res.status(200).json(new ApiResponse(200, allTodos.rows, "Todos fetched"));
  } catch (err) {
    console.error(err.message);
  }
}

exports.getTodo = async (req, res) => {
  try {
    const todo = await todoServices.getTodo(req);
    res.status(200).json(new ApiResponse(200, todo.rows, "Todo fetched"));
  } catch (err) {
    console.error(err.message);
  }
}

exports.updateTodo = async (req, res) => {
  try {
    const result = await todoServices.updateTodo(req);
    res.status(200).json(new ApiResponse(200, result.rows[0], "Todo is updated"));
  } catch (err) {
    console.error(err.message);
  }
}

exports.deleteTodo = async (req, res) => {
  try {
    const result = await todoServices.deleteTodo(req);
    res.status(200).json(new ApiResponse(200, result.rows[0], "Todo deleted successfully"));
  } catch (err) {
    console.error(err.message);
  }
}
