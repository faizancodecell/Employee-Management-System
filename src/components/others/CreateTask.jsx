import React, { useState } from 'react'

const CreateTask = () => {
    const [title, setTaskTitle] = useState('')
    const [description, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [asignTo, setAsignTo] = useState('')
    const [category, setTaskCategory] = useState('')

    const [newTask, setNewTask] = useState({})

    const submitHandler = () => {

        setNewTask({ title, description, category, taskDate, active: false, newTask: true, failed: false, complete: false })

        const res = localStorage.getItem('employees')
        if (res) {
            const data = JSON.parse(res)
            data.forEach((elem) => {
                if (elem.name == asignTo) {
                   elem.tasks.push(newTask)
                }
            })
        }

        setTaskTitle('')
        setTaskDate('')
        setTaskDescription('')
        setAsignTo('')
        setTaskCategory('')
    }


    return (
        <div>
            <form onSubmit={(e) => {
                e.preventDefault()
                submitHandler()
            }}
                className='bg-[#7676761c] flex flex-wrap items-center gap-8 justify-between p-6 rounded-lg  mx-auto my-6 w-11/12'>
                <div className='w-2/5 min-w-123 flex flex-col gap-4'>
                    <div>
                        <h3>Task Title</h3>
                        <input value={title}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            className='border border-gray-300 w-full py-2  px-5 mt-1 rounded ' type="text" placeholder='Enter task' />
                    </div>
                    <div>
                        <h3>Date</h3>
                        <input value={taskDate}
                            onChange={(e) => setTaskDate(e.target.value)}
                            className='border border-gray-300 w-full py-2  px-5 mt-1 rounded ' type="date" name="" id="" />
                    </div><div>
                        <h3>Asign to</h3>
                        <input value={asignTo}
                            onChange={(e) => setAsignTo(e.target.value)}
                            className='border border-gray-300 w-full py-2  px-5 mt-1 rounded ' type="text" placeholder='Employee name' />
                    </div><div>
                        <h3>Category</h3>
                        <input value={category}
                            onChange={(e) => setTaskCategory(e.target.value)}
                            className='border border-gray-300 w-full py-2  px-5 mt-1 rounded ' type="text" placeholder='design, dev, etc' />
                    </div>
                </div>
                <div className='w-2/5 min-w-123 flex flex-col gap-5'>
                    <div>
                        <h3>Description</h3>
                        <textarea value={description}
                            onChange={(e) => setTaskDescription(e.target.value)}
                            className=' border border-gray-300 w-full py-2  px-5 mt-1 rounded ' rows={9} cols={30} name="" id="" placeholder='Ener task details'></textarea>
                    </div>
                    <button className='w-full bg-emerald-500 p-3 rounded cursor-pointer'>Create Task</button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask