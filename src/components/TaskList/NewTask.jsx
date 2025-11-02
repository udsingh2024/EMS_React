import React from 'react'

const NewTask = () => {
  return (
    <div className='h-full ml-3 flex-shrink-0 w-[300px] p-5 bg-yellow-600 rounded-xl'>
        <div className='flex justify-between items-center'>
            <h3 className='bg-red-600 px-3 py-1 text-sm rounded'>{data.category}</h3>
            <h4>{data.date}</h4>
        </div>
        <h2 className='mt-5 text-2xl font-semibold'>{data.title}</h2>
        <p className='text-sm mt-2'>{data.description}</p>

        <div className='mt-4'>
            <button className='w-full bg-red-400 active:scale-95 rounded font-semibold'>Accept Task</button>
        </div>
      </div>
  )
}

export default NewTask
