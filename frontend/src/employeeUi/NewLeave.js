import React ,{useState} from 'react'
import { LeaveHook } from '../hooks/LeaveHook';


const NewLeave = ()=>{
    const {newLeave, isLoading} = LeaveHook();
    const [error , setError] = useState("");
    const [name , setName] = useState("");
    const [content , setContent] = useState("");
    const leave = {name , content}
    const handleSubmit = (e)=>{
        e.preventDefault();
        newLeave(leave,setError);
    }
    return(
        <div className = 'flex justify-center items-center flex-row w-full h-full relative  '>
        <form onSubmit={handleSubmit} className="absolute top-5 left-1/2 -translate-x-1/2 bg-custme-glass rounded-lg shadow-custom sm:w-96 box-border p-4 h-96 w-72">
            <label className="form-label mx-3">Type</label>
            <input className="form-input m-auto" type='text' value={name} onChange={(e)=>{setName(e.target.value)}}  onFocus={()=>{setError("")}}/>
            <label className="form-label mx-3">Content</label>
            <input className="form-input" type='text' value={content} onChange={(e)=>{setContent(e.target.value)}}  onFocus={()=>{setError("")}}  />
            <div className={error === "" ? (null) : ("error")}>{error}</div>
            <button className='btn m-3 absolute left-1/2 -translate-x-1/2 bottom-2'>{isLoading?("Waiting..."):("New Leave")}</button>
        </form>
        </div>
    )
}

export default NewLeave