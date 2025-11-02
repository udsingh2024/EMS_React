import React, { useState } from 'react'

const Login = ({handleLogin}) => {


  // console.log(handleLogin);
  
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const submitHandler = (e) =>{
        e.preventDefault()
        // console.log('Email is: ',email);
        // console.log('Password is: ', password);
        handleLogin(email, password)
        setEmail('')
        setPassword('')
    }



  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-600 p-20 rounded-xl'>

        <form
         className='flex flex-col items-center justify-center'
         onSubmit={(e)=>{submitHandler(e)}}
        >
            <input
            required 
            className='border-2 border-emerald-600 px-5 py-3 text-xl outline-none bg-transparent placeholder:text-gray-500 rounded-full' type="email" placeholder='Enter your email'
            value={email}
            onChange={(e)=>{
                setEmail(e.target.value)
            }}
            />

            <input 
            required className='border-2 border-emerald-600 mt-3 px-5 py-3 text-xl outline-none bg-transparent placeholder:text-gray-500 rounded-full' type="password" placeholder='Enter password' 
            value={password}
            onChange={(e)=>{
                setPassword(e.target.value)
            }}
            />

            <button className='border-none bg-emerald-600 px-5 py-3 text-xl text-white outline-none placeholder:text-white rounded-full mt-5 font-semibold'>Login</button>
        </form>

      </div>
    </div>
  )
}

export default Login
