import React ,{useEffect} from 'react'

const PayEmp = ({pays}) => {
 
   return (
       <div className="w-full h-full bg-gray-200 flex justify-center box-border p-10 ">
         <div className="w-full overflow-y-auto mb-5">

           <div className="project flex ">
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center  w-32 ">Salary</h1>
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center   w-32 ">Bounce</h1>            
             <h1 className="text-main-green font-bold border-r-2 border-gray-200 text-center   w-32">Deduction</h1>            
             <h1 className="text-main-green font-bold w-full text-center   ">Message</h1>            
           </div>
 
           {(pays.length !== 0) ? (pays.map(pay =>{
             return( 
               <div className="project flex justify-between" key={pay._id}>
             <h1 className="text-main-blue h-full font-bold border-r-2 border-gray-200 text-center  w-32 ">{pay.salary}</h1>
             <h1 className="text-main-blue h-full font-bold border-r-2 border-gray-200 text-center  w-32">{pay.bounce}</h1>            
             <h1 className="text-main-blue h-full font-bold border-r-2 border-gray-200 text-center  w-32">{pay.salaryDeduction}</h1>            
             <h1 className="text-main-blue h-full font-bold  text-center w-full ">{pay.message}</h1>            
           </div>
             )
           })):(<div className='flex justify-center font-bold text-xl text-main-blue' >There is no Payroll yet</div>)}
           
         </div>
         </div>
   )
}

export default PayEmp ;