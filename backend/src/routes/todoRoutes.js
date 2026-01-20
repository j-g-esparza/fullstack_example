import { Router } from "express";
import TodoController from "../controllers/todoController.js";

const router = Router();
// Todo Routes
// Get all todos
router.get("/todos", (req, res) => {
  const todoController = new TodoController();
  res.status(200).json(todoController.getAllTodos());
});
// Get a specific todo by ID
router.get("/todos/:id", (req, res) => {
    try {      
      const todoController = new TodoController();  
        const todo = todoController.getTodoById(req.params.id);
        if (!todo) {
            return res.status(404).send('Todo not found');
        }
      res.status(200).json(todo);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// Create a new todo
router.post("/todos", (req, res) => {
  const todoController = new TodoController();
  todoController.createTodo(req.body);
  res.status(201).json(req.body);
});
// Update an existing todo
router.put("/todos/:id", (req, res) => {
  try {    
    const todoController = new TodoController();
    const todo = todoController.getTodoById(req.params.id);
    if (!todo) {
        return res.status(404).send('Todo not found');
    }
    const success = todoController.updateTodo(req.params.id, req.body);
    if (!success) {
        return res.status(404).send('Todo not found');
    }
    res.status(200).json(req.body);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// Delete a todo
router.delete("/todos/:id", (req, res) => {
  try {
    const todoController = new TodoController();
    const todo = todoController.getTodoById(req.params.id);
    if (!todo) {
        return res.status(404).send('Todo not found');
    }
    const success = todoController.deleteTodo(req.params.id);
    if (!success) {
        return res.status(404).send('Todo not found');
    }
    res.status(200).json({ message: 'Todo deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
router.delete("/todos/clear", (req, res) => {
    try {
      const todoController = new TodoController();
      todoController.clearTodos();
      res.status(200).json({ message: 'All todos cleared successfully' });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });
export default router;