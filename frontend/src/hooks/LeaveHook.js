import React , {useState} from 'react'

export const LeaveHook = () => {
     const [isLoading , setLoading] = useState(false);
     const [leaves , setLeaves] = useState([]);

     const newLeave = async (leave , setError)=>{
            setLoading(true);
        const res = await fetch("http://localhost:4000/api/leave/newleave",{
            method : "POST",
            credentials : 'include',
            headers : {"Content-Type" : "application/json"} ,
            body : JSON.stringify(leave)
        })
        const json = await res.json();

        console.log(json);

        if(json.succeed){
           
            setLoading(false);
            // Navigate("/signin");
        }
        if(json.succeed === false){
            setLoading(false);
            if(json.mess) setError(json.mess);
            if(json.err) ;
        }
     }
     const deleteLeave = async (id)=>{
        setLoading(true);
            const res = await fetch(`http://localhost:4000/api/leave/delete/${id}`,{
            method : "DELETE",
            headers : {
                'Content-Type' : 'application/json'
            },
            credentials : 'include',
        })
        const json = await res.json();

        console.log(json);

        if(json.succeed){
           
            setLoading(false);
            // Navigate("/signin");
        }
        if(json.succeed === false){
            setLoading(false);
            if(json.mess) 
            if(json.err) ;
        }
     }
     const acceptLeave = async (id)=>{
        setLoading(true);

        console.log(id);
           const res = await fetch(`http://localhost:4000/api/leave/accept/${id}`,{
            method : "PATCH",
               headers : {
                'Content-Type' : 'application/json'
            },
            credentials : 'include',
        })
        const json = await res.json();

        console.log(json);

        if(json.succeed){
           
            setLoading(false);
            // Navigate("/signin");
        }
        if(json.succeed === false){
            setLoading(false);
            if(json.mess) 
            if(json.err) ;
        }
         
     }
     const refuseLeave = async (id)=>{
         setLoading(true)
           const res = await fetch(`http://localhost:4000/api/leave/refuse/${id}`,{
            method : "PATCH",
               headers : {
                'Content-Type' : 'application/json'
            },
            credentials : 'include',
        })
        const json = await res.json();

        console.log(json);

        if(json.succeed){
           
            setLoading(false);
            // Navigate("/signin");
        }
        if(json.succeed === false){
            setLoading(false);
            if(json.mess) 
            if(json.err) ;
        }
     }
     const showDetailLeave = async (id)=>{
         setLoading(true)
           const res = await fetch(`http://localhost:4000/api/leave/${id}`,{
            method : "GET",
               headers : {
                'Content-Type' : 'application/json'
            },
            credentials : 'include',
        })
        const json = await res.json();

        console.log(json);

        if(json.succeed){
           
            setLoading(false);
            // Navigate("/signin");
        }
        if(json.succeed === false){
            setLoading(false);
            if(json.mess) 
            if(json.err) ;
        }
    }
    const getAllLeaves = async ()=>{
         setLoading(true)
           const res = await fetch(`http://localhost:4000/api/leave/allleavess`,{
            method : "GET",
               headers : {
                'Content-Type' : 'application/json'
            },
            credentials : 'include',
        })
        const json = await res.json();
     
        console.log(json);
     
        if(json.succeed){
           
            setLoading(false);
            setLeaves(json.leaves);
            // Navigate("/signin");
        }
        if(json.succeed === false){
            setLoading(false);
            if(json.mess) 
            if(json.err) ;
        }

     }
     const getLeaveUser = async ()=>{
        setLoading(true)
           const res = await fetch(`http://localhost:4000/api/leave/leaves/user`,{
            method : "GET",
               headers : {
                'Content-Type' : 'application/json'
            },
            credentials : 'include',
        })
        const json = await res.json();
     
        console.log(json);
     
        if(json.succeed){
           
            setLoading(false);
            setLeaves(json.leaves);
            // Navigate("/signin");
        }
        if(json.succeed === false){
            setLoading(false);
            if(json.mess) 
            if(json.err) ;
        }

     }

     return {newLeave , isLoading , leaves , deleteLeave , acceptLeave , refuseLeave , showDetailLeave , getAllLeaves , getLeaveUser}
    }


