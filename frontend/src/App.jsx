import { useState } from 'react'
import { FaPlus } from "react-icons/fa";
import './styles/app.css'

const App = () => {
  const [todo, setTodo] = useState('');
  const [todos, setTodos] = useState([]);
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setTodo('');
    } catch (error) {
      console.log(error.message);
    }
  }
  return (
    <main className='app'>
      <section className='bg-white w-3/4 md:w-1/4 h-3/4 px-12 py-8 rounded flex flex-col'>
        <h1 className='text-3xl font-medium'>Todo App</h1>
        <form onSubmit={handleSubmit} className="mt-4">
          <section className='flex h-10'>
            <input type="text" name="todo" id="todo" placeholder='Add your new todo' className='border-2 border-gray-400 py-1 px-3 rounded flex-1 mr-2' value={todo} onChange={(e) => setTodo(e.target.value)} />
            <button type="submit" className='bg-purple-700 h-full w-12 flex items-center justify-center rounded hover:cursor-pointer hover:bg-purple-900'><FaPlus color='white' size={22} /></button>
          </section>
        </form>
        <section className='flex-1'></section>
        <section className='flex h-10 items-center justify-between'>
          <p className='text-lg'>You have pending tasks</p>
          <button type='button' className='bg-purple-700 text-white text-lg w-32 h-full rounded hover:cursor-pointer hover:bg-purple-900'>Clear All</button>
        </section>
      </section>
    </main>
  )
}

export default App