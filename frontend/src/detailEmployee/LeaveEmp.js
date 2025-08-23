import React, { useEffect } from 'react'

import { LeaveHook } from '../hooks/LeaveHook'

const LeaveEmp = ({leaves}) => {
  const {deleteLeave} = LeaveHook();
 
  return (
      <div className="w-full h-full bg-gray-200 flex justify-center box-border p-10 ">
        <div className="w-full">

          {(leaves.length !== 0) ? (leaves.map(leave =>{
            return(
              <div className="project flex justify-between overflow-y-auto" key={leave._id}>
            <h1 className="text-main-blue font-bold w-40">{leave.name}</h1>
            <h1 className="text-main-blue font-bold translate-x-6 w-72 text-wrap">{leave.content}</h1>     
            <div className='flex  justify-evenly gap-3'>
            <button className={(leave.status === "accepted") ? ("greenbtn") : ((leave.status === "waiting") ? ("bluebtn"):("redbtn"))}>{leave.status}</button>
            <button className='purplebtn' onClick={()=>{deleteLeave(leave._id)}}>Delete</button>
            </div>       
          </div>
            )
          })):(<div className='flex justify-center font-bold text-xl text-main-blue' >There is no leave yet</div>)}
          
        </div>
        </div>
  )
}

export default LeaveEmp