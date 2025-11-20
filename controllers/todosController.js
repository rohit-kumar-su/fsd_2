const { 
  getAllTodos, 
  addTodo, 
  findTodoById, 
  updateTodoDone 
} = require('../data/todos');
const getAllTodosHandler = (req, res) => {
  try {
    const todos = getAllTodos();
    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};
const addTodoHandler = (req, res) => {
  try {
    const { task } = req.body;
    
    if (!task) {
      return res.status(400).json({ 
        error: 'Task is required',
        message: 'Please provide a task in the request body: { "task": "your task here" }'
      });
    }
    if (typeof task !== 'string') {
      return res.status(400).json({ 
        error: 'Invalid input type',
        message: 'Task must be a string'
      });
    }
    if (task.trim().length === 0) {
      return res.status(400).json({ 
        error: 'Invalid task',
        message: 'Task cannot be empty'
      });
    }
    
    const newTodo = addTodo(task.trim());
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add todo' });
  }
};
const updateTodoHandler = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id) || id <= 0) {
      return res.status(400).json({ 
        error: 'Invalid ID',
        message: 'ID must be a positive number'
      });
    }
    const todo = updateTodoDone(id);
    
    if (!todo) {
      return res.status(404).json({ 
        error: 'Task not found',
        message: `Todo with id ${id} does not exist`
      });
    }
    res.json({
      message: 'Task updated',
      todo: todo
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

module.exports = {
  getAllTodosHandler,
  addTodoHandler,
  updateTodoHandler
};

