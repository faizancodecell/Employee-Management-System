import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

const App = () => {

  const [user, setUser] = useState(null)
  const [loggedInUserData, setLoggedInUserData] = useState(null)
  const [loggedInAdminData, setLoggedInAdminData] = useState(null)
  const authData = useContext(AuthContext)

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser")
    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      if (userData.role == "employee") {
        setUser(userData.role)
        setLoggedInUserData(userData.data)
      } else {
        setUser(userData.role)
        setLoggedInAdminData(userData.data)
      }
    }
  }, [authData])


  const handleLogout = () => {
    localStorage.setItem("loggedInUser", "")
    setUser(null)
  }

  const handleLogin = (email, password) => {
    if (authData && authData.admin.find((e) => e.email == email && e.password == password)) {
      const admin = authData.admin.find((e) => e.email == email && e.password == password)
      setLoggedInAdminData(admin)
      setUser('admin')
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin", data: admin }))
    }
    else if (authData && authData.employees.find((e) => e.email == email && e.password == password)) {
      const employee = authData.employees.find((e) => e.email == email && e.password == password)
      setLoggedInUserData(employee)
      setUser('employee')
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "employee", data: employee }))
    }
    else {
      alert("Invalid Credentials")
    }
  }




  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == "admin" ? <AdminDashboard handleLogout={handleLogout} data={loggedInAdminData} /> : ''}
      {user == 'employee' ? <EmployeeDashboard handleLogout={handleLogout} data={loggedInUserData} /> : ''}
    </>
  )
}

export default App 