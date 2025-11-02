import React, { useState } from 'react'

const CreateTask = () => {

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDecription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [assignTo, setAssignTo] = useState('')
  const [category, setCategory] = useState('')

  const [newTask, setNewTask] = useState({})

  const submitHandler = (e) =>{
    e.preventDefault()
    setNewTask({taskTitle, taskDecription, taskDate, assignTo, category, active:false, newTask: true, failed:false, completed: false})

    const data  = JSON.parse(localStorage.getItem('employees'))
    console.log(data)
    data.forEach((e)=>{
      if(assignTo == e.name){
        e.tasks.push(newTask)
        e.taskCount.newTask++
      }
    })
    localStorage.setItem('employees', JSON.stringify(data))

    setTaskTitle('')
    setTaskDescription('')
    setTaskDate('')
    setAssignTo('')
    setCategory('')

  }

  return (
    <div>
      <div className='p-5 bg-[#1C1C1C] mt-7 rounded'> 
        <form onSubmit={(e)=>{
          submitHandler(e)
        }} 
        className='flex w-full flex-wrap items-start justify-between'
        >
            <div className='w-1/2'>
                <div>
                    <h3 className='text-sm text-gray-300 font-semibold mb-0.5'>Task Title</h3>
                    <input 
                    value={taskTitle}
                    onChange={(e)=>{
                      setTaskTitle(e.target.value)
                    }}
                    className='text-sm px-2 py-1 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
                    type="text" 
                    placeholder='Make a UI design' />
                </div>

                <div>
                    <h3 className='text-sm text-gray-300 font-semibold mb-0.5'>Date</h3>
                    <input 
                    value={taskDate}
                    onChange={(e)=>{
                      setTaskDate(e.target.value)
                    }}
                    className='text-sm px-2 py-1 w-4/5 rounded text-gray-400 outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
                    type="date" />
                </div>

                <div>
                    <h3 className='text-sm text-gray-300 font-semibold mb-0.5'>Assign To</h3>
                    <input 
                    value={assignTo}
                    onChange={(e)=>{
                      setAssignTo(e.target.value)
                    }}
                    className='text-sm px-2 py-1 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
                    type="text" 
                    placeholder='Employee Name' />
                </div>

                <div>
                    <h3 className='text-sm text-gray-300 font-semibold mb-0.5'>Category</h3>
                    <input 
                    value={category}
                    onChange={(e)=>{
                      setCategory(e.target.value)
                    }}
                    className='text-sm px-2 py-1 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4' 
                    type="text" 
                    placeholder='design, dev, etc' />
                </div>
            </div>

            <div className='w-2/5 flex flex-col items-start'>
                <h3 className='text-sm text-gray-300 mb-0.5 font-semibold'>Description</h3>
                <textarea 
                value={taskDecription}
                    onChange={(e)=>{
                      setTaskDescription(e.target.value)
                    }}
                name="" cols={30} rows={10} 
                className='w-full h-44 text-sm px-4 py-2 outlinw-none rounded bg-transparent border-[1px] border-gray-400'></textarea>

                <button className='bg-emerald-500 text-white px-5 font-semibold py-3 hover:bg-emerald-600 rounded text-sm mt-4 w-full active:scale-95'>Create Task</button>
            </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTask
