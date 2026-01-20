const TodoClearAll = ({ todos, handleClearTodos}) => {
  return (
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
  );
};

export default TodoClearAll;
