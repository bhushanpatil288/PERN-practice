const todoServices = require("../services/todoServices.js");
const ApiResponse = require("../utils/ApiResponse.js");
const asyncHandler = require("../utils/asyncHandler.js");

exports.createTodo = asyncHandler(async (req, res) => {
  const newTodo = await todoServices.createTodo(req);
  res.status(201).json(new ApiResponse(201, newTodo.rows[0], "New todo added"));
})

exports.getAllTodos = asyncHandler(async (req, res) => {
  let allTodos = await todoServices.getAllTodos();
  res.status(200).json(new ApiResponse(200, allTodos.rows, "Todos fetched"));
})

exports.getTodo = asyncHandler(async (req, res) => {
  const todo = await todoServices.getTodo(req);
  res.status(200).json(new ApiResponse(200, todo.rows, "Todo fetched"));
})

exports.updateTodo = asyncHandler(async (req, res) => {
  const result = await todoServices.updateTodo(req);
  res.status(200).json(new ApiResponse(200, result.rows[0], "Todo is updated"));
})

exports.deleteTodo = asyncHandler(async (req, res) => {
  const result = await todoServices.deleteTodo(req);
  res.status(200).json(new ApiResponse(200, result.rows[0], "Todo deleted successfully"));
})
