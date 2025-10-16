import { Check, Edit, Trash2, X } from 'lucide-react'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteAllTodo, deleteTodo, toggleTodo, updateTodo } from '../redux/todoSlice'

const TodoList = () => {
    const [editingId, setEditingId] = useState(null)
    const [editingText, setEditingText] = useState("")
    const dispatch = useDispatch()
    const { todos } = useSelector(store => store.todo)

    const handleEdit = (todo)=>{
        setEditingId(todo.id)
        setEditingText(todo.text)
    }

    const confirmEdit = (id)=>{
        dispatch(updateTodo({id, newtext:editingText}))
        setEditingId("")
    }
    return (
        <div>
            {
                todos.map((todo) => {
                    return <div key={todo.id} className='bg-gray-200 w-[600px] p-3 rounded-lg mb-3 flex justify-between items-center'>
                        {
                            editingId === todo.id ? <div>
                                <input type="text" className='text-black border p-1' value={editingText} onChange={(e)=>setEditingText(e.target.value)}/>
                            </div> :
                                <h1 onClick={() => dispatch(toggleTodo(todo.id))} className={`cursor-pointer ${todo.completed ? "line-through text-gray-600" : null}`}>{todo.text}</h1>
                        }
                        <div className='flex gap-4 items-center '>
                            {
                                editingId === todo.id ? <div className='flex gap-3 items-center'>
                                    <Check onClick={()=>confirmEdit(todo.id)} className='text-green-500 cursor-pointer'/>
                                    <X onClick={()=>setEditingId(null)} className='text-red-600 cursor-pointer'/>
                                </div>:
                                <Edit onClick={()=>handleEdit(todo)} className='text-green-600 cursor-pointer' />
                            }
                            <Trash2 className='text-red-600 cursor-pointer' onClick={() => dispatch(deleteTodo(todo.id))} />
                        </div>

                    </div>
                })
            }
            {
                todos.length > 1 ? <button onClick={() => dispatch(deleteAllTodo())} className='bg-red-500 text-white px-4 py-2 rounded-lg cursor-pointer'>All Clear</button> : null
            }
        </div>
    )
}

export default TodoList
