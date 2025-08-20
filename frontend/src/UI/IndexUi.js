import React from 'react'
import { Route, BrowserRouter , Routes } from 'react-router-dom'
import NavBar from '../components/NavBar'
import SignIn from "../authentication/SignIn"
import SignUp from "../authentication/SignUp"
import Home from "../components/Home"

const IndexUi = () => {
  return (
    <div className = "bg-gray-200 w-full h-screen" >
        <BrowserRouter>
        <NavBar/>
        <Routes>
            <Route path='/signin' element={<SignIn/>}/>
            <Route path='/' element={<Home/>}/>
            <Route path='/signup' element={<SignUp/>}/>
        </Routes>
        </BrowserRouter>
    </div>
  )
}

export default IndexUi