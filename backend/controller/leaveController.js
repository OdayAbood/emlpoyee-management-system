const { json } = require("express");
const  LeaveRequest = require("../models/leaveModel");
const User = require("../models/userModel");

const newLeave = async (req , res)=>{
      const {name , content} = req.body ; 

    if(!name || !content) return res.json({succeed:false , mess:"All fields are required"})

    const leave = {   name , content ,  userid:req.user._id}
    try{
        const newLeave = await LeaveRequest.create(leave) ;
        res.json({succeed : true , mess:"The task add it correctly" , leave:newLeave});
    }
    catch(err){
        res.json({succeed : false , err});
    }
}

const deleteLeave =async (req ,res) =>{
    const id = req.params.leaveid ;
    try{
        const leave = await  LeaveRequest.findByIdAndDelete({_id : id});
        res.json({succeed : true , mess:"The leave delete it correctly" , leave});
    }
    catch(err){
        res.json({succeed : false , err});
    }
}
const giveProjectToTeam = async (req , res)=>{
    const id = req.params.leaveid ;
    const {teamid }= req.body ;
    try {
        await  LeaveRequest.findByIdAndDelete({_id:id} , {teamid}) ;
        res.json({succeed : true , mess:"update it "});
    }
    catch(err){
        res.json({succeed : false , err})
    }
}
const showDetailLeave = async(req , res) =>{
       const  leaveid = req.params.leaveid ; 
       try {
         const leave = await LeaveRequest.findById({_id : leaveid});

         const userid = leave.userid ;

         const employee = await User.findById({_id : userid}).select("-password");

         res.json({succeed : true , mess:"The leave is here" , leave , employee});
       }
       catch(err){
         res.json({succeed :false , err})
       }
}
const giveLeave = async (req , res) =>{

    console.log(req.path , req.method)
    const leaveid = req.params.leaveid ;
    
    console.log(leaveid);
    try {
        console.log("hello")
        const leave = await LeaveRequest.findByIdAndUpdate({_id : leaveid} , {status :  "accepted" , completed : true} , {new : true});
        console.log(leave);

        res.json({succeed : true , leave})
    }
    catch(err){
        res.json({succeed : false , err});
    }
}
const refuseLeave = async (req , res) =>{
    const leaveid = req.params.leaveid ;

    try {
        const leave = await LeaveRequest.findByIdAndUpdate({_id : leaveid} , {status :  "refused" , completed:true} , {new : true})

        res.json({succeed : true , leave})
    }
    catch(err){
        res.json({succeed : false , err});
    }
}
const getAllLeaves = async(req , res)=>{
    console.log("hello from the all employes");
    console.log(req.path , req.method);
     try{
        const leaves = await LeaveRequest.find({completed : false});
        console.log(leaves);
        res.json({succeed : true , leaves});
     }
     catch(err){
        console.log(err);
         res.status(404).json({succeed : false , err  , mess:"hello from the all employes"});
     }
}
const getLeavellUser= async(req , res)=>{
    console.log("hello from the all leaves for specifiec user" , req.user._id);
    console.log(req.path , req.method);
    const {_id} =  req.user;
    console.log(_id)
     try{
        const leaves = await LeaveRequest.find({userid : _id });
        console.log(leaves);
        res.json({succeed : true , leaves});
     }
     catch(err){
        console.log(err);
         res.status(404).json({succeed : false , err  , mess:"hello from the all employes"});
     }
}
module.exports = {newLeave , deleteLeave , giveProjectToTeam , showDetailLeave  , giveLeave , refuseLeave , getAllLeaves , getLeavellUser} ;