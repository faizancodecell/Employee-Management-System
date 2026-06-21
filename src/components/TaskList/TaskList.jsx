import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import NewTask from './NewTask'
import FailedTask from './FailedTask'

const TaskList = ({ data }) => {
    return (
        <div id='tasklist' className='h-[55%] py-5 text-white flex gap-5 items-center justify-start overflow-x-auto w-full mt-10'>
            {data.tasks.map((elem, idx) => {
                if (elem.active) {
                    return <AcceptTask elem={elem} key={idx} />
                }
                if (elem.newTask) {
                    return <NewTask elem={elem} key={idx} />
                }
                if (elem.complete) {
                    return <CompleteTask elem={elem} key={idx} />
                }
                if (elem.failed) {
                    return <FailedTask elem={elem} key={idx} />
                }
            })}
        </div>
    )
}

export default TaskList