import React from 'react'
import { FaPlus } from "react-icons/fa";
import './styles/app.css'

const App = () => {
  const handleSubmit = (e) => {
    e.preventDefault()
  }
  return (
    <main className='app'>
      <section className='bg-white w-3/4 md:w-1/2 h-3/4 px-12 py-8 rounded flex flex-col'>
        <h1 className='text-3xl font-medium'>Todo App</h1>
        <form onSubmit={handleSubmit}>
          <input type="text" name="todo" id="todo" placeholder='Add your new todo' />
          <button type="submit"><FaPlus /></button>
        </form>
        <section className='flex-1'></section>
        <section className='flex'>
          <p>You have pending tasks</p>
          <button type='button'>Clear All</button>
        </section>
      </section>
    </main>
  )
}

export default App