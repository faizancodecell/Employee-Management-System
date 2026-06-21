import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password)
    setEmail("")
    setPassword("")
  }

  return (
    <div className='flex bg-gray-900 h-screen items-center justify-center'>
      <div className='shadow-2xl bg-gray-950 border border-gray-800 py-18 px-12 rounded-xl'>
        <form onSubmit={(e) => {
          submitHandler(e)
        }} className='flex flex-col items-center justify-center'>
          <h1 className='font-bold text-4xl text-emerald-600 pb-8'>Login</h1>
          <input
            onChange={(e) => { setEmail(e.target.value) }}
            value={email}
            required className='border-2 border-emerald-600 rounded-full py-2 px-5 bg-white text-lg outline-none ' type="email" placeholder='Enter your email' />
          <input
            onChange={(e) => { setPassword(e.target.value) }}
            value={password}
            required className='border-2 border-emerald-600 rounded-full mt-3 py-2 px-5 bg-white text-lg outline-none ' type="password" placeholder='Enter password' />
          <button className='mt-6 w-full cursor-pointer active:scale-95 bg-emerald-600 rounded-full py-3 px-9 placeholder:text-white text-white text-lg outline-none '>Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Login