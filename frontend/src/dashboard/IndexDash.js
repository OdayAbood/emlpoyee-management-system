import React , {useContext , useEffect} from 'react'
import SideBar from "../components/SideBar"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomeDash from './HomeDash'
import Home from '../components/Home'
import NavBar from '../components/NavBar'
import Leaves from './Leaves'
import Payroll from './Payroll'
// import Setting from './Setting'
import Employees from './Employees'
import NewEmployee from './NewEmployee'
import AllEmployee from './AllEmployee'
import PayEmp from '../employeeUi/PayEmp'
import LeavesEmp from '../employeeUi/LeavesEmp'
import  NewLeave  from '../employeeUi/NewLeave'
import UserContextProvider, {userContext} from "../context/userContext"
import NavDetail from '../detailEmployee/NavDetail'
import NotFound from '../components/NotFound'

const IndexDash = () => {
  const {user , checkIfuser} = useContext(userContext);

  useEffect(()=>{
    checkIfuser();
  },[user])
  return (
    <div className="w-full h-screen flex">
      <UserContextProvider>
        <BrowserRouter>
        <SideBar/>
        <div  className="flex-1 overflow-hidden bg-gray-200">
          {/* <NavBar/> */}
            <Routes>
                <Route path='/dashboard/home' element={user && user.role === "owner" ? (<HomeDash/>):(<NotFound/>)}/>
                <Route path='/dashboard/leaves' element={user && user.role === "owner" ? (<Leaves/>):(<NotFound/>)}/>
                <Route path='/dashboard/employees' element={user && user.role === "owner" ? (<Employees/>):(<NotFound/>)}/>
                <Route path='/dashboard/payroll/:empid' element={user && user.role === "owner" ? (<Payroll/>) : (<NotFound/>)}/>
                <Route path='/dashboard/newemployee' element={user && user.role === "owner" ? (<NewEmployee/>) : (<NotFound/>)}/>
                <Route path='/dashboard/employeedetail/:id' element={user && user.role === "owner" ? (<NavDetail/>) : (<NotFound/>)}/>
                <Route path='/dashboard/allemployees' element={user && user.role === "owner" ? (<AllEmployee/>) : (<NotFound/>)}/>
                <Route path='/dashboard/payroll' element={user && user.role === "employee" ? (<PayEmp/>):(<NotFound/>)}/>
                <Route path='/dashboard/leave/emp' element={user && user.role === "employee" ? (<LeavesEmp/>):(<NotFound/>)}/>
                <Route path='/leave/new' element={user && user.role === "employee" ? (<NewLeave/>) : (<NotFound/>)}/>
                <Route path='/' element={<Home/>}/>

            </Routes>
        </div>
        </BrowserRouter>
        </UserContextProvider>
    </div>
  )
}

export default IndexDash