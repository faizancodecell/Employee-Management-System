import React from 'react'

const AcceptTask = ({ elem }) => {
    return (
        <div className='h-full relative w-85 shrink-0 bg-yellow-400 p-5 rounded-xl'>
            <div className='flex items-center justify-between'>
                <h3 className='bg-red-600 py-1 px-3 rounded text-sm'>{elem.category}</h3>
                <h4 className='text-sm'>{elem.taskDate}</h4>
            </div>
            <div>
                <h2 className='text-2xl mt-5 font-semibold'>{elem.title}</h2>
                <p className='mt-2 text-sm'>{elem.description}</p>
            </div>
            <div className='flex absolute w-5/6 bottom-3 justify-between '>
                <button className='bg-green-500 cursor-pointer rounded font-medium py-1 px-2 text-xs'>Mark as Complete</button>
                <button className='bg-red-500 cursor-pointer rounded font-medium py-1 px-2 text-xs'>Mark as Failed</button>
            </div>
        </div>
    )
}

export default AcceptTask