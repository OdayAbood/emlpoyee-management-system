import React ,{useEffect} from 'react'

const PayEmp = ({pays}) => {
 
   return (
       <div className="w-full h-full bg-gray-200 flex justify-center box-border p-10 ">
         <div className="w-full overflow-y-auto mb-5">

           <div className="project flex ">
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center  w-32 ">Salary</h1>
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center  translate-x-6 w-32 p-2 box-border">Bounce</h1>            
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center  translate-x-6 w-32">Deduction</h1>            
             <h1 className="text-main-green font-bold border-r-2 border-gray-200  translate-x-6 ">Message</h1>            
           </div>
 
           {(pays.length !== 0) ? (pays.map(pay =>{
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

export default PayEmp ;