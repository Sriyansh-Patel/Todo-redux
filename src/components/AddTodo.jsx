import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../features/todo/todoSlices'
function AddTodo() {
    const [input,setInput]=useState("");
    const dispatch=useDispatch();

    const addTodoHandler=(e)=>{
        e.preventDefault();
        // dispatch method use reducer to change in stores
        // dispatch addTodo action
        dispatch(addTodo(input));
        setInput("");
    }
  return (
    <form onSubmit={addTodoHandler} className='flex gap-2'>
      <input type="text" placeholder="Add Todo" value={input} onChange={(e)=>setInput(e.target.value)} className='border p-2' />
      <button type="submit" className='bg-blue-500 text-white p-2'>Add</button>
        </form>
  )
}

export default AddTodo