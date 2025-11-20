const express = require('express');
const router = express.Router();
const {
  getAllTodosHandler,
  addTodoHandler,
  updateTodoHandler
} = require('../controllers/todosController');

// GET /todos → List all tasks
router.get('/', getAllTodosHandler);

// POST /todos → Add a new task
router.post('/', addTodoHandler);

// PATCH /todos/:id → Update done to true
router.patch('/:id', updateTodoHandler);

module.exports = router;

