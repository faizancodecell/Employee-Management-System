import React from 'react'
import Header from '../others/Header'
import TaskList from '../TaskList/TaskList'
import TaskListNumber from '../TaskList/TaskListNumber'

const EmployeeDashboard = ({handleLogout, data}) => {
  return (
    <div className='p-10 bg-gray-950 h-screen'>
      <Header handleLogout={handleLogout} data={data} />
      <TaskListNumber data={data} />
      <TaskList data={data} />
    </div>
  )
}

export default EmployeeDashboard