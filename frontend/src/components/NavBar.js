import React from 'react'
import {Link} from 'react-router-dom'

const NavBar = () => {
  return (
    <div className="w-full h-10 bg-white rounded-xl flex justify-center">
      <ul className="flex w-1/2 justify-evenly ">
        <li className="text-main-blue font-bold"><Link to="/signin">SignIn</Link></li>
        <li className="text-main-blue font-bold"><Link to="/signUp">SignUp</Link></li>
      </ul>
    </div>
  )
}

export default NavBar