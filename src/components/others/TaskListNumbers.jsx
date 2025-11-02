import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5 screen'>


      <div className='px-10 py-6 rounded-xl w-[45%] bg-red-500'>
            <h1 className='text-3xl font-semibold'>{data.taskCount.active}</h1>
            <h3 className='text-xl font-medium'>New Task</h3>
      </div>

      <div className='px-10 py-6 rounded-xl w-[45%] bg-blue-500'>
            <h1 className='text-3xl font-semibold'>{data.taskCount.newTask}</h1>
            <h3 className='text-xl font-medium'>Completed Task</h3>
      </div>

      <div className='px-10 py-6 rounded-xl w-[45%] bg-green-500'>
            <h1 className='text-3xl font-semibold'>{data.taskCount.completed}</h1>
            <h3 className='text-xl font-medium'>Accepetd Task</h3>
      </div>

      <div className='px-10 py-6 rounded-xl w-[45%] bg-yellow-500'>
            <h1 className='text-3xl font-semibold'>{data.taskCount.failed}</h1>
            <h3 className='text-xl font-medium'>Failed Task</h3>
      </div>
    </div>
  )
}

export default TaskListNumbers
