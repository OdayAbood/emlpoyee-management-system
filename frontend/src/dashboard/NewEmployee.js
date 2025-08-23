import React , {useState} from 'react'
import { EmployeeHook } from '../hooks/EmployeeHook';
import NavDashSetting from './NavDashSetting';

const NewEmployee = ()=>{
    const {newEmployee , isLoading} = EmployeeHook();
    const [error , setError] = useState("");
    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [name , setName] = useState("")
    const user = {name , email , password};
    const handleSubmit = (e)=>{
      
        e.preventDefault();
        newEmployee(user , setError);

    }
    return(
        <div className = ' flex-row w-full h-full relative bg-gray-200   ' >
            <NavDashSetting/>
        <form onSubmit={handleSubmit} className="absolute top-5 left-1/2 -translate-x-1/2 bg-custme-glass rounded-lg shadow-custom sm:w-96 w-72 box-border p-4 h-600 mt-10">
            <label className="form-label">FullName</label>
            <input  className="form-input" type='text' value={name} onChange={(e)=>{setName(e.target.value)}}  onFocus={()=>{setError("")}}/>
            <label className="form-label ">Email</label>
            <input className="form-input m-auto" type='email' value={email} onChange={(e)=>{setEmail(e.target.value)}}  onFocus={()=>{setError("")}} />
            <label className="form-label ">PassWord</label>
            <input className="form-input" type='password' value={password} onChange={(e)=>{setPassword(e.target.value)}}  onFocus={()=>{setError("")}}   />
            <div className={error === "" ? (null) : ("error")}>{error}</div>
            <button className='btn m-3 absolute left-1/2 -translate-x-1/2 bottom-2 text-purple-600' >{isLoading?("Waiting..."):("Add New Employee")}</button>
        </form>
        </div>
    )
}

export default NewEmployee
