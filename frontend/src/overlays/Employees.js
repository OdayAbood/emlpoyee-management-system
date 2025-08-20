import React , {useEffect, useState} from 'react'
import { EmployeeHook } from '../hooks/EmployeeHook';

const Employees = () => {
//  const [selected , setSelected] = useState();
  
  const {newEmployee , isLoading , employees , getALLEmployees , showDetailEmp , fireEmployee , addEmployeeToTeam} = EmployeeHook();
  
  useEffect(()=>{
    getALLEmployees();
  },[employees])

  return (
            <div className="w-full box-border  p-5">
          {(employees.length !== 0 ) ? (
            employees.map((employee)=>{
              return(
              <option key={employee._id} className="project flex justify-between bg-white" onSelect={()=>{console.log(employee)}}>
            {employee._id}
            {/* <option className="flex w-96 justify-around gap-3">
              <button className="redbtn">Detail</button>
              <button className="purplebtn">Fire Him</button>
            </option> */}
          </option>
              )
            })
          ) : (<div>There is no employees yet</div>)}
          </div>
  )
}

export default Employees