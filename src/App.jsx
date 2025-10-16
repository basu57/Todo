import React from 'react'
import TodoInput from './components/TodoInput'
import TodoList from './components/TodoList'

const App = () => {
  return (
    <div className='flex justify-center items-center flex-col gap-10 mt-20'>
      <h1 className='font-bold text-4xl text-white'>Add your Tasks📝</h1>
      <TodoInput/>
      <TodoList/>
    </div>
  )
}

export default App
