import React from 'react'
import Header from '../others/Header'
import CreateTask from '../others/CreateTask'
import AllTask from '../others/AllTask'

const AdminDashboard = ({ handleLogout, data }) => {
  return (
    <div className=' bg-gray-950 text-white min-h-screen w-full p-5 '>
      <div className='w-11/12 mx-auto'>
        <Header handleLogout={handleLogout} data={data} />
      </div>
      <CreateTask />
      <AllTask />
    </div>
  )
}

export default AdminDashboard