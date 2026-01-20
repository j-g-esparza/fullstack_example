import { FaPlus } from "react-icons/fa";

const TodoForm = ({ handleSubmit, todo, setTodo}) => {
  return (
    <form onSubmit={handleSubmit} className="mt-4">
      <section className="flex h-10">
        <input
          type="text"
          name="todo"
          id="todo"
          placeholder="Add your new todo"
          className="border-2 border-gray-400 py-1 px-3 rounded flex-1 mr-2"
          value={todo}
          required
          onChange={(e) => setTodo(e.target.value)}
        />
        <button
          type="submit"
          className="bg-purple-700 h-full w-12 flex items-center justify-center rounded hover:cursor-pointer hover:bg-purple-900"
        >
          <FaPlus color="white" size={22} />
        </button>
      </section>
    </form>
  );
};

export default TodoForm;
