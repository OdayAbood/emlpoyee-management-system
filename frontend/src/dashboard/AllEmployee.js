import React , {useEffect} from 'react'
import NavDashSetting from './NavDashSetting';
import { useNavigate } from 'react-router-dom';

import { EmployeeHook } from '../hooks/EmployeeHook';

// import Employees from './Employees';

const AllEmployee = ()=>{

  const Navigate = useNavigate();

const { isLoading , employees , getALLEmployees , showDetailEmp , fireEmployee } = EmployeeHook();

  
  useEffect(()=>{
    getALLEmployees();
  },[employees])
  
    return(
        <div className = 'bg-gray-200 w-full h-full  '>
            <NavDashSetting/>
            <div className="w-full box-border  p-5">
          <h1 className="text-center text-xl font-bold my-4 text-main-red">All Employees</h1>
          {(employees.length !== 0 ) ? (
            employees.map((employee)=>{
              return(
              <div key={employee._id} className="project flex justify-between">
            <h1 className="text-main-blue font-bold">{employee.name}</h1>
            <div className="flex w-96 justify-around gap-3">
              <button className="bluebtn" onClick={()=>{Navigate(`/dashboard/employeedetail/${employee._id}`)}}>Detail</button>
              <button className="redbtn" onClick={()=>fireEmployee(employee._id)}>Fire Him</button>
              <button className="greenbtn" onClick={()=> Navigate(`/dashboard/payroll/${employee._id}`)}>Payroll</button>
            </div>
          </div>
              )
            })
          ) : (<div className='flex justify-center font-bold text-xl text-main-blue'>There is no employees yet</div>)}
          </div>
           
        </div>
    )
}

export default AllEmployee
