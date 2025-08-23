import React , {useState , useEffect} from 'react'
import { useParams } from 'react-router-dom';

import EmpDetail from './EmpDetail';
import LeaveEmp from './LeaveEmp';
import PayEmp from './PayEmp'

import { EmployeeHook } from '../hooks/EmployeeHook';

const NavDetail = () => {
    const [type , setType] = useState("information");
    const {id} = useParams();
    const { isLoading , showDetailEmp , emp  } = EmployeeHook();

    useEffect(()=>{
        showDetailEmp(id);
        // console.log(emp)
    },[[]])
  return (
    <div className='bg-gray-200 h-full '>
        <div className='flex justify-center gap-5 mt-10 '>
              <button className="bluebtn" onClick={()=>{setType("payroll")}}>Payrolls</button>
              <button className="redbtn" onClick={()=>setType("information")}>Information </button>
              <button className="greenbtn" onClick={()=>setType("leave")}>Leaves</button>
        </div>
        {type === "information" ? (<EmpDetail user={emp.employee}/>) : (type === "payroll" ? (<PayEmp pays={emp.pays}/>) : (<LeaveEmp leaves={emp.leaves}/>))}
    </div>
  )
}

export default NavDetail