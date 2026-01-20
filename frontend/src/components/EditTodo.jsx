import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { toast } from "react-toastify";

const EditTodo = ({ clearEditTodo, editTodo, handleUpdateTodo }) => {
  const [title, setTitle] = useState(editTodo.title);
  const [completed, setCompleted] = useState(editTodo.completed);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: title || "Updated Untitled Todo",
        completed,
      };
      await handleUpdateTodo(editTodo.id, payload);
      clearEditTodo();
    } catch {
      toast.error("Failed to update todo");
    }
  };
  return (
    <section className="fixed h-screen w-screen z-10 flex items-center justify-center top-0 left-0 bg-black/70">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-3/4 md:w-1/4 px-12 py-8 rounded flex flex-col"
      >
        <header className="flex justify-between items-center mb-4">
          <h2 className="text-2xl">Edit Todo</h2>
          <button
            type="button"
            onClick={clearEditTodo}
            className="hover:cursor-pointer hover:text-gray-500"
          >
            <IoMdClose size={32} />
          </button>
        </header>
        <label htmlFor="edit-title">Title</label>
        <input
          type="text"
          name="edit-title"
          id="edit-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="border-2 border-gray-300 rounded p-1 h-10 mb-2 mt-1"
        />
        <label htmlFor="edit-completed">Completed? (Check for yes)</label>
        <input
          type="checkbox"
          name="edit-completed"
          id="edit-completed"
          checked={completed}
          onChange={(e) => setCompleted(e.target.checked)}
          className="border-2 border-gray-300 rounded p-1 h-10 self-start mt-2"
        />
        <button type="submit" className="self-start bg-blue-600 text-white px-4 py-2 rounded mt-4 hover:cursor-pointer hover:bg-blue-800">
          Edit Todo
        </button>
      </form>
    </section>
  );
};

export default EditTodo;
