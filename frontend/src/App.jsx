import { useState, useEffect } from "react";
import "./styles/app.css";
import {
  getTodos,
  createTodo,
  deleteTodo,
  clearTodos,
  updateTodo,
} from "./services/todoService";
import Todo from "./components/Todo";
import TodoForm from "./components/TodoForm";
import TodoClearAll from "./components/TodoClearAll";
import EditTodo from "./components/EditTodo";

const App = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editTodo, setEditTodo] = useState({
    id: null,
    title: "",
    completed: false,
  });
  const clearEditTodo = () => {
    setEditTodo({
      id: null,
      title: "",
      completed: false,
    });
  };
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
  };
  const handleClearTodos = async () => {
    try {
      await clearTodos();
      setTodos([]);
    } catch (error) {
      console.log(error.message);
    }
  };
  const handleUpdateTodo = async (id, updatedTodo) => {
    try {
      const newTodo = await updateTodo(id, updatedTodo);
      setTodos(todos.map((todo) => (todo.id === id ? newTodo : todo)));
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    const handleGetTodos = async () => {
      try {
        setLoading(true);
        const todos = await getTodos();
        setTodos(todos);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };
    handleGetTodos();
  }, []);
  return (
    <main className="app">
      <section className="bg-white w-3/4 md:w-1/4 h-3/4 px-12 py-8 rounded flex flex-col">
        <h1 className="text-3xl font-medium">Todo App</h1>
        <TodoForm handleSubmit={handleSubmit} todo={todo} setTodo={setTodo} />
        <section className="flex-1 mt-3">
          {loading ? (
            <p>Loading todos...</p>
          ) : (
            <>
              {todos?.map((todo) => (
                <Todo
                  key={todo.id}
                  todo={todo}
                  handleDeleteTodo={handleDeleteTodo}
                  setEditTodo={setEditTodo}
                />
              ))}
            </>
          )}
        </section>
        <TodoClearAll todos={todos} handleClearTodos={handleClearTodos} />
      </section>
      {editTodo.id && (
        <EditTodo
          clearEditTodo={clearEditTodo}
          editTodo={editTodo}
          handleUpdateTodo={handleUpdateTodo}
        />
      )}
    </main>
  );
};

export default App;
