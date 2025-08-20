import React from 'react'
import { Link } from 'react-router-dom'

const NavDashSetting = () => {
  return (
     <div className="w-full h-10 bg-white rounded-xl">
        <ul className="flex justify-around items-center h-full">
            <li ><Link to="/dashboard/newemployee"  className="text-dark-gray font-bold">Add New Employee</Link></li>
            <li><Link to="/dashboard/allemployees" className="text-dark-gray font-bold">See All Your Employee</Link></li>
            {/* <li><Link to="/dashboard/allteams" className="text-dark-gray font-bold">See All Your Employee</Link></li> */}
        </ul>
     </div>
  )
}

export default NavDashSetting