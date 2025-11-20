
let todos = [
  { id: 1, task: "Learn Node", done: false }
];

// Get all todos
const getAllTodos = () => {
  return todos;
};

// Add a new todo
const addTodo = (task) => {
  // Generate a new ID (get the highest ID and add 1)
  const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
  
  const newTodo = {
    id: newId,
    task: task,
    done: false
  };
  
  todos.push(newTodo);
  return newTodo;
};

// Find todo by ID
const findTodoById = (id) => {
  return todos.find(t => t.id === id);
};

// Update todo done status
const updateTodoDone = (id) => {
  const todo = findTodoById(id);
  if (todo) {
    todo.done = true;
    return todo;
  }
  return null;
};

module.exports = {
  getAllTodos,
  addTodo,
  findTodoById,
  updateTodoDone
};

