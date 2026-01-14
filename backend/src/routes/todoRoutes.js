const express = require('express');
const router = express.Router();
const {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo,
} = require('../controllers/todoController');

// Define routes and map them to controller functions
router.get('/', getAllTodos);        // GET /api/todos
router.get('/:id', getTodoById);     // GET /api/todos/:id
router.post('/', createTodo);        // POST /api/todos
router.put('/:id', updateTodo);      // PUT /api/todos/:id
router.delete('/:id', deleteTodo);   // DELETE /api/todos/:id

module.exports = router;
