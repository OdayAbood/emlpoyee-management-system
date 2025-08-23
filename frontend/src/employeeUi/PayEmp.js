import React ,{useEffect} from 'react'

import {PayrollHook} from "../hooks/PayrollHook"

const PayEmp = () => {

  const  { isLoading , payrolls , getPayrollUser} = PayrollHook();
 
   useEffect(()=>{
     getPayrollUser();
   }, [])
   return (
       <div className="w-full h-full bg-gray-200 flex justify-center box-border p-10 ">
         <div className="w-full">
           <h1 className="text-center text-xl font-bold my-4 text-main-red">All Pays for empployee</h1>

           <div className="project flex ">
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center  w-32 ">Salary</h1>
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center  translate-x-6 w-32 p-2 box-border">Bounce</h1>            
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center  translate-x-6 w-32">Deduction</h1>            
             <h1 className="text-main-green font-bold border-r-2 border-gray-200  translate-x-6 ">Message</h1>            
           </div>
 
           {(payrolls.length !== 0) ? (payrolls.map(pay =>{
             return( 
               <div className="project flex justify-between" key={pay._id}>
             <h1 className="text-main-blue h-full font-bold border-r-2 border-gray-200 text-center  w-16 ">{pay.salary}</h1>
             <h1 className="text-main-blue h-full font-bold border-r-2 border-gray-200 text-center  translate-x-6 w-16">{pay.bounce}</h1>            
             <h1 className="text-main-blue h-full font-bold border-r-2 border-gray-200 text-center  translate-x-6 w-16">{pay.salaryDeduction}</h1>            
             <h1 className="text-main-blue h-full font-bold border-r-2 border-gray-200   translate-x-6 flex-1">{pay.message}</h1>            
           </div>
             )
           })):(<div className='flex justify-center font-bold text-xl text-main-blue' >There is no Payroll yet</div>)}
           
         </div>
         </div>
   )
}

export default PayEmp