import React , {useContext , useEffect} from 'react'
import { NavLink } from 'react-router-dom'
import {userContext} from "../context/userContext"



const SideBar = () => {

  const {user , checkIfuser} = useContext(userContext);

   useEffect(()=>{
    checkIfuser();
    // console.log(user);
  },[user])

  return (
     <div className="w-80 bg-gray-300 justify-center flex ">
        
          {user.role === "employee" ? (
            <ul className=" w-full rounded-md mt-20">
              <li className="li-sidebar"><NavLink to="/" className="link-nav">Home</NavLink></li>
              <li className="li-sidebar"><NavLink to="/dashboard/leave/emp" className="link-nav">Leaves Emp</NavLink></li>
              <li className="li-sidebar"><NavLink to="/leave/new" className="link-nav">NewLeave</NavLink></li>
              <li className="li-sidebar"><NavLink to="/dashboard/payroll" className="link-nav">Payroll</NavLink></li>
            </ul>) : (
              <ul className=" w-full rounded-md mt-20">
              <li className="li-sidebar"><NavLink to="/" className="link-nav">Home</NavLink></li>
                <li className="li-sidebar"><NavLink to="/dashboard/home" className="link-nav">Home Dashboard</NavLink></li>
                <li className="li-sidebar"><NavLink to="/dashboard/leaves" className="link-nav">Leaves Request</NavLink></li>
                <li className="li-sidebar"><NavLink to="/dashboard/setting" className="link-nav">Setting</NavLink></li>      
            </ul>)}
       
    
      </div>
  )
} 

export default SideBar