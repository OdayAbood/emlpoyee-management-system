import React, {useEffect} from 'react'
import { LeaveHook } from '../hooks/LeaveHook'
import { EmployeeHook } from '../hooks/EmployeeHook'

const HomeDash = () => {

    const {recent , recentEmployee} = EmployeeHook();
    const {recentLeave , recentLeaves} =LeaveHook();

    useEffect(()=>{
        recentEmployee();
        recentLeaves();
    }, [])

  return (
         <div className="w-full h-full bg-gray-200 mt-20 ">
             <div className="flex gap-10 justify-around w-full h-72 translate-y-5 ">
                <div className="bg-main-red flex-1 rounded-xl ml-10 shadow-2xl ">
                    <h1 className="text-xl font-bold text-white text-center mt-20 ">Number Of Your All Employee</h1>
                    <h3  className="text-4xl font-bold text-white text-center" >{recent && recent.numberOfEmp}</h3>
                </div>
                <div className="bg-main-green flex-1 rounded-xl  shadow-2xl ">
                    <h1 className="text-xl font-bold text-white text-center mt-20">Number Of Your Fired Employee</h1>
                    <h3  className="text-4xl font-bold text-white text-center" >{recent && recent.numOfFirEmp}</h3>
                </div>
                <div className="bg-main-purble flex-1 rounded-xl mr-10  shadow-2xl">
                    <h1 className="text-xl font-bold text-white text-center mt-20">All Leaves</h1>
                    <h3  className="text-4xl font-bold text-white text-center" >{recentLeave && recentLeave.numOfLeaves}</h3>
                    <h1 className="text-xl font-bold text-white text-center">Pending Leaves</h1>
                    <h3  className="text-4xl font-bold text-white text-center" >{recentLeave && recentLeave.numPfPendLeaves}</h3>
                </div>
            </div>
            <div className="flex gap-10 justify-around w-full h-80 mt-10 ">
                  <div className="bg-white flex-1 rounded-xl ml-10 shadow-2xl box-border p-6 font-bold flex  flex-wrap ">
          
                    <div className='w-96'>Recent Employee</div>
                    <div className='flex justify-evenly ' >
                        <div className='w-40 text-red-500'>Name</div>
                        <div className='w-64 text-red-500'>Email</div>
                    </div>
                    { recent &&
                        (recent.length !== 0 ? (recent.employees.map(emp =>{
                            return(
                                <div className='flex justify-evenly ' key={emp._id}>
                                    <div className='w-40'>{emp.name}</div>
                                    <div className='w-64'>{emp.email}</div>
                                </div>
                            )
                        })) : (<div>There Is No Recent Employee</div>))
                    }
                  </div>
                <div className="bg-white flex-1 rounded-xl mr-10  shadow-2xl box-border p-6 font-bold flex  flex-wrap ">
                       <div className='w-96'>Recent Leave</div>
                       <div className='flex justify-evenly ' >
                        <div className='w-40 text-red-500'>Type</div>
                        <div className='w-64 text-red-500'>Message</div>
                    </div>
                    { recentLeave &&
                        (recentLeave.length !== 0 ? (recentLeave.recentLeaves.map(leave =>{
                            return(
                                <div className='flex justify-evenly ' key={leave._id}>
                                    <div className='w-40'>{leave.name}</div>
                                    <div className='w-64 overflow-hidden h-8'>{leave.content}</div>
                                </div>
                            )
                        })) : (<div>There Is No Recent Employee</div>))
                    }
                </div>
            </div>
         </div>
  )
}

export default HomeDash