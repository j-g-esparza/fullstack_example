let todos = [];
let currentId = 1;
export default class TodoController {
    // Controller function to get all todos
    getAllTodos() {
        return todos;
    }
    // Controller function to get a todo by ID
    getTodoById(id) {
        return todos.find(t => t.id === parseInt(id));
    }
    // Controller function to create a new todo
    createTodo(todo) {
        todo.id = currentId;
        todos.push(todo);
        currentId++;
        return todo;
    }
    // Controller function to update an existing todo
    updateTodo(id, updatedTodo) {
        const index = todos.findIndex(t => t.id === parseInt(id));
        if (index === -1) {
            return null;
        }
        updatedTodo.id = parseInt(id);
        todos[index] = updatedTodo;
        return updatedTodo;
    }
    // Controller function to delete a todo
    deleteTodo(id) {
        const index = todos.findIndex(t => t.id === parseInt(id));
        if (index === -1) {
            return null;
        }
        const deletedTodo = todos.splice(index, 1);
        return deletedTodo;
    }
    clearTodos() {
        todos = [];
        return todos;
    }
}