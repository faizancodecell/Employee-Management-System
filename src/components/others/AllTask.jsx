import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'


const AllTask = () => {

    const authData = useContext(AuthContext)


    return (
        <div id='alltask' className='bg-[#7676761c] p-6 w-11/12 rounded mx-auto'>
            <div className='bg-emerald-500 rounded flex mb-2 justify-between py-2 px-4'>
                <h2 className='w-1/5'>Employee Name</h2>
                <h3 className='w-1/5'>NewTasks</h3>
                <h4 className='w-1/5'>ActiveTask</h4>
                <h5 className='w-1/5'>Completed</h5>
                <h4 className='w-1/5'>Failed</h4>
            </div>
            <div className='overflow-y-auto'>
                {authData.employees.map((elem, idx) => {
                    return (
                        <div key={idx} className='border rounded flex mb-2 justify-between py-2 px-4'>
                            <h2 className='w-1/5 text-white'>{elem.name}</h2>
                            <h3 className='w-1/5 text-green-600'>{elem.tasksCount.newTask}</h3>
                            <h5 className='w-1/5 text-yellow-600'>{elem.tasksCount.active}</h5>
                            <h5 className='w-1/5 text-blue-600'>{elem.tasksCount.complete}</h5>
                            <h5 className='w-1/5 text-red-600'>{elem.tasksCount.failed}</h5>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default AllTask