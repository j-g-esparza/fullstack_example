import { useState, useEffect } from "react";
import "./styles/app.css";
import { getTodos, createTodo, deleteTodo, clearTodos } from "./services/todoService";
import Todo from "./components/Todo";
import TodoForm from "./components/TodoForm";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: todo || "Untitled Todo",
        completed: false,
      };
      const newTodo = await createTodo(payload);
      if (newTodo) {
        setTodos([...todos, newTodo]);
      }
      setTodo("");
    } catch (error) {
      console.log(error.message);
    }
  };
  const handleDeleteTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos(todos.filter((todo) => todo.id !== id));
    } catch (error) {
      console.log(error.message);
    }
  }
  const handleClearTodos = async () => {
    try {
      await clearTodos();
      setTodos([]);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    const handleGetTodos = async () => {
      const todos = await getTodos();
      setTodos(todos);
    };
    handleGetTodos();
  }, []);
  return (
    <main className="app">
      <section className="bg-white w-3/4 md:w-1/4 h-3/4 px-12 py-8 rounded flex flex-col">
        <h1 className="text-3xl font-medium">Todo App</h1>
        <TodoForm handleSubmit={handleSubmit} todo={todo} setTodo={setTodo} />
        <section className="flex-1 mt-3">
          {todos?.map((todo) => (
            <Todo key={todo.id} todo={todo} handleDeleteTodo={handleDeleteTodo} />
          ))}
        </section>
        <section className="flex h-10 items-center justify-between">
          <p className="text-lg">You have {todos?.length || 0} pending tasks</p>
          <button
            type="button"
            className="bg-purple-700 text-white text-lg w-32 h-full rounded hover:cursor-pointer hover:bg-purple-900"
            onClick={handleClearTodos}
          >
            Clear All
          </button>
        </section>
      </section>
    </main>
  );
};

export default App;
