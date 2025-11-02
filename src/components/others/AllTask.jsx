import React, { useContext } from 'react'
import {AuthContext} from '../../context/AuthProvider'

const AllTask = () => {

  const authData = useContext(AuthContext)
  // console.log(authData.employees.name)

  return (
    <div className='bg-[#1C1C1C] p-5 rounded mt-5'>

      <div className='bg-red-400 mb-2 px-4 py-2 flex justify-between rounded'>
          <h2 className='text-lg font-medium w-1/5'>Employees Name</h2>
          <h3 className='text-lg font-medium w-1/5'>New Task</h3>
          <h5 className='text-lg font-medium w-1/5'>Active</h5>
          <h3 className='text-lg font-medium w-1/5'>Completed</h3>
          <h5 className='text-lg font-medium w-1/5'>Failed</h5>
      </div>

      <div id='tasks' className='h-[80%] overflow-auto'>
        {authData.employees.map((e, idx)=>{
          return <div key={idx} className='border-2 border-emerald-500 mt-2 px-4 py-2 flex justify-between rounded'>
            <h2 className='text-lg font-medium w-1/5 text-blue-300'>{e.name}</h2>
            <h3 className='text-lg font-medium w-1/5 text-yellow-500'>{e.taskCount.newTask}</h3>
            <h5 className='text-lg font-medium w-1/5 text-white-600'>{e.taskCount.active}</h5>
            <h3 className='text-lg font-medium w-1/5 text-green-600'>{e.taskCount.completed}</h3>
            <h5 className='text-lg font-medium w-1/5 text-red-600'>{e.taskCount.failed}</h5>
          </div>
          })}
      </div>

    </div>
  )
}

export default AllTask
