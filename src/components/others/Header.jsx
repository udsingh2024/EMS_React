import React, { useState } from 'react'

const Header = ({data}) => {

  // const [userName, setUserName] = useState('')
  // if(!data) {setUserName('Admin')}
  // else setUserName(data.name)

  const logOutUser = () =>{
    localStorage.setItem('loggedInUser','')
    window.location.reload()
  }

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium text-white'>Hello <br /> <span className='text-3xl font-semibold'>userName 🖐️</span></h1>
      <button onClick={logOutUser} className='px-5 py-2 bg-red-600 text-white font-medium rounded-sm active:scale-95'>Log Out</button>
    </div>
  )
}

export default Header
