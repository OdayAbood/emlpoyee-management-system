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
                <Route path='/dashboard/home' element={<HomeDash/>}/>
                <Route path='/dashboard/leaves' element={<Leaves/>}/>
                <Route path='/dashboard/employees' element={<Employees/>}/>
                <Route path='/dashboard/payroll/:empid' element={<Payroll/>}/>
                <Route path='/dashboard/newemployee' element={<NewEmployee/>}/>
                <Route path='/dashboard/employeedetail/:id' element={<NavDetail/>}/>
                <Route path='/dashboard/allemployees' element={<AllEmployee/>}/>
                <Route path='/dashboard/payroll' element={<PayEmp/>}/>
                <Route path='/dashboard/leave/emp' element={<LeavesEmp/>}/>
                <Route path='/leave/new' element={<NewLeave/>}/>
                <Route path='/' element={<Home/>}/>

            </Routes>
        </div>
        </BrowserRouter>
        </UserContextProvider>
    </div>
  )
}

export default IndexDash