import React from 'react'

const EmpDetail = ({user}) => {
  // console.log(user);
  return (
    <div className="flex justify-center mt-10 w-full h-full">
      {user ? ( <div className="felx max-w-96  shadow-custom w-72 h-600 rounded-3xl sm:w-4/5 ">
        <h1 className=" font-bold w-full flex justify-center box-border p-2 mt-4 border-b-4 border-hover">Employee Information</h1>
        <div  className=" font-bold w-full flex  box-border p-3 my-2 border-b-4 border-hover">
         Employee Name  :  {user.name} </div>
        <div className=" font-bold w-full flex  box-border p-3 my-2 border-b-4 border-hover">
         Employee ID : {user._id}  
        </div>
        <div className=" font-bold w-full flex  box-border p-3 my-2 border-b-4 border-hover">
          Number Of Leaves :  {}
        </div>
        <div className=" font-bold w-full flex  box-border p-3 my-2 border-b-4 border-hover">
          Employee Email : {user.email}
        </div>
        <div className=" font-bold w-full flex  box-border p-3 my-2 border-b-4 border-hover">
          Number Of Work Tasks : 
        </div>
        <div className=" font-bold w-full flex  box-border p-3 my-2 border-b-4 border-hover">
          Number Of Personal Tasks : 
        </div>
      </div>) : (null)}
     
    </div>
  )
}

export default EmpDetail