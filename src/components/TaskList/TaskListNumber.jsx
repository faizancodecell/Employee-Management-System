import React from 'react'

const TaskListNumber = ({ data }) => {
    return (
        <div className='flex text-white mt-10 w-full gap-5 justify-between'>
            <div className='py-6 px-9 rounded-xl w-[45%] bg-green-400'>
                <h2 className='text-3xl font-semibold'>{data.tasksCount.newTask}</h2>
                <h3 className='text-xl font-medium'>New Task</h3>
            </div>
            <div className='py-6 px-9 rounded-xl w-[45%] bg-yellow-400'>
                <h2 className='text-3xl font-semibold'>{data.tasksCount.active}</h2>
                <h3 className='text-xl font-medium'>Accepted Task</h3>
            </div>
            <div className='py-6 px-9 rounded-xl w-[45%] bg-blue-400'>
                <h2 className='text-3xl font-semibold'>{data.tasksCount.complete}</h2>
                <h3 className='text-xl font-medium'>Completed Task</h3>
            </div>
            <div className='py-6 px-9 rounded-xl w-[45%] bg-red-400'>
                <h2 className='text-3xl font-semibold'>{data.tasksCount.failed}</h2>
                <h3 className='text-xl font-medium'>Failed Task</h3>
            </div>
        </div>
    )
}

export default TaskListNumber