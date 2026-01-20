import { useState } from "react";
import { FaTrash } from "react-icons/fa6";
import { HiOutlinePencilAlt } from "react-icons/hi";

const Todo = ({ todo, handleDeleteTodo, setEditTodo }) => {
  const [hovered, setHovered] = useState(false);
  return (
    <section
      className="border-b-2 border-gray-200 py-2 relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h1 className={`${todo.completed ? "line-through text-gray-500" : ""}`}>{todo.title}</h1>
      {hovered && (
        <section className="absolute top-0 right-0">
          <button
            type="button"
            className="bg-green-600 mr-2 p-1.5 rounded hover:cursor-pointer hover:bg-green-800"
            onClick={() =>
              setEditTodo({
                id: todo.id,
                title: todo.title,
                completed: todo.completed,
              })
            }
          >
            <HiOutlinePencilAlt color="white" size={18} />
          </button>
          <button
            type="button"
            className="bg-red-500 p-1.5 rounded hover:cursor-pointer hover:bg-red-700"
            onClick={() => handleDeleteTodo(todo.id)}
          >
            <FaTrash color="white" size={18} />
          </button>
        </section>
      )}
    </section>
  );
};

export default Todo;
