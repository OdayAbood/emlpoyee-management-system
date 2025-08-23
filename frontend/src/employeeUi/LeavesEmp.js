import React, { useEffect } from 'react'

import { LeaveHook } from '../hooks/LeaveHook'

const LeavesEmp = () => {
  const {getLeaveUser , isLoading , leaves , deleteLeave} = LeaveHook();

  useEffect(()=>{
    getLeaveUser();
  }, [leaves])
  return (
      <div className="w-full h-full bg-gray-200 flex justify-center box-border p-10 ">
        <div className="w-full">
          <h1 className="text-center text-xl font-bold my-4 text-main-red">All Leaves for You</h1>


          {(leaves.length !== 0) ? (leaves.map(leave =>{
            return(
              <div className="project flex justify-between" key={leave._id}>
            <h1 className="text-main-blue font-bold w-40">{leave.name}</h1>
            <h1 className="text-main-blue font-bold translate-x-6 w-72 text-wrap">{leave.content}</h1>     
            <div className='flex  justify-evenly gap-3'>
            <button className={(leave.status === "accepted") ? ("greenbtn") : ((leave.status === "waiting") ? ("bluebtn"):("redbtn"))}>{leave.status}</button>
            <button className='purplebtn' onClick={()=>{deleteLeave(leave._id)}} disabled={!leave.completed}>Delete</button>
            </div>       
          </div>
            )
          })):(<div className='flex justify-center font-bold text-xl text-main-blue' >There is no leave yet</div>)}
          
        </div>
        </div>
  )
}

export default LeavesEmp