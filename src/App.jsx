import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashboard from './components/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Dashboard/AdminDashboard'
import { getLocalStorage, setLocalStorage } from './utils/localStorage'
import { AuthContext } from './context/AuthProvider'
import { data } from 'autoprefixer'

const App = () => {

  const [user, setUser] = useState(null)
  const authData = useContext(AuthContext)
  const [loggedInUserData, setloggedInUserData] = useState(null)
  // console.log(authData)


  // useEffect(()=>{
  //   if(authData){
  //     const loggedInUser = localStorage.getItem('loggedInUser')
  //     if(loggedInUser){
  //       setUser(loggedInUser.role)
  //     }
  //   }
  // }, [authData])


  // useEffect(()=>{
  //   const loggedInUser = localStorage.getItem('loggedInUser')
  //   if(loggedInUser){
  //     const userData = JSON.parse(loggedInUser)
  //     setUser(userData.role)
  //     setloggedInUserData(userData.data)
  //   }
  // },[])

  // localStorage.clear()

  const handleLogin = (email, password) =>{
    if(authData && authData.admin.find((e)=> email == e.email && password == e.password)){
      setUser('admin')
      localStorage.setItem('loggedInUser', JSON.stringify({role: 'admin'}))
    }else if(authData){
      const employee = authData.employees.find((e)=> email == e.email && password == e.password);
      if(employee){
        // set the user role to 'employee' so it matches the render check below
        setUser('employee')
        setloggedInUserData(employee)
        localStorage.setItem('loggedInUser', JSON.stringify({role: 'employee', data:employee}))
      }
    }else{
      alert("Invalid Credentials");
    }
  }  

  // localStorage.clear()

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} />: ''}
      {user == 'admin' ? <AdminDashboard /> : (user == 'employee' ? <EmployeeDashboard data = {loggedInUserData}/> : null)}
    </>
  )
}

export default App
