import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlices'

function Todo() {
  const todos = useSelector((state) => state.todo.todos )
  const dispatch = useDispatch();

  return (
    <div>
      {todos.map((todo) => (
        <div key={todo.id} className='flex justify-between items-center border-b p-2'>
          <span>{todo.text}</span>
          <button
            onClick={() => dispatch(removeTodo(todo.id))}
            className='bg-red-500 text-white p-1 rounded'
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  )
}

export default Todo
