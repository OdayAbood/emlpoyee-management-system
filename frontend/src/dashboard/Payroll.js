import React, { useState } from 'react';

import { useParams } from 'react-router-dom';

import {PayrollHook} from "../hooks/PayrollHook"

const Payroll = () => {
  const {empid} = useParams();
  const  { isLoading , payrolls , addBounce , addSalary , addSalaryDeduction , getAllPayroll } = PayrollHook();
  const [salary , setSalary] = useState(0);
  const [error , setError] = useState("");
  const [bounce , setBonus] = useState(0);
  const [ salaryDeduction  , setsalaryDeduction ] = useState(0);
  const [message , setMessage] = useState("");

  const salaryData = {salary , message};
  const bounceData = {bounce , message};
  const deductionData = {salaryDeduction , message};
  const handleSubmitB = (e) => {
    e.preventDefault();
    console.log(bounceData);
    addBounce(empid , bounceData , setError)
    
  };
  const handleSubmitS = (e) => {
        e.preventDefault();
    console.log(salaryData);
    addSalary(empid , salaryData , setError);
    
  };
  const handleSubmitD = (e) => {
        e.preventDefault();
    console.log(deductionData)
    addSalaryDeduction(empid , bounceData , setError)
  };

  const formStyle = "bg-white shadow-md rounded px-8 pt-6 pb-8 mb-6";
  const inputStyle = "shadow Payrollearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline";
  const labelStyle = "block text-gray-700 text-sm font-bold mb-2";
  const buttonStyle = "bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline";

  return (
    <div className="min-h-screen bg-gray-100 p-6 ">
      <h1 className="text-3xl font-bold text-center mb-8">Employee Compensation Forms</h1>

      {/* Salary Form */}
      <div className='flex justify-evenly flex-wrap'>
      <form onSubmit={(e) => {  handleSubmitS(e)}} className={formStyle}>
        <h2 className="text-xl font-semibold mb-4">Salary</h2>
        <label className={labelStyle}>Amount</label>
        <input
          type="text"
          name="amount"
          placeholder="Amount"
          value={salary.amount}
          onChange={(e)=>{setSalary(+e.target.value)}}
          className={inputStyle}
        />
        <label className={labelStyle}>Description</label>
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={message}
          onChange={(e)=>{setMessage(e.target.value)}}
          className={inputStyle}
        />
        <button type="submit" className={`${buttonStyle} mt-4`}>Submit Salary</button>
      </form>

      {/* Bonus Form */}
      <form onSubmit={(e) => {  handleSubmitB(e) }} className={formStyle}>
        <h2 className="text-xl font-semibold mb-4">Bonus</h2>
        <label className={labelStyle}>Amount</label>
        <input
          type="text"
          name="amount"
          placeholder="Amount"
          value={bounce.amount}
       onChange={(e)=>{setBonus(+e.target.value)}}
          className={inputStyle}
        />
        <label className={labelStyle}>Description</label>
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={message}
       onChange={(e)=>{setMessage(e.target.value)}}
          className={inputStyle}
        />
        <button type="submit" className={`${buttonStyle} mt-4`}>Submit Bonus</button>
      </form>

      {/*  salaryDeduction  Form */}
      <form onSubmit={(e) => { handleSubmitD(e) }} className={formStyle}>
        <h2 className="text-xl font-semibold mb-4"> salaryDeduction </h2>
        <label className={labelStyle}>Amount</label>
        <input
          type="text"
          name="amount"
          placeholder="Amount"
          value={ salaryDeduction .amount}
          onChange={(e)=>{setsalaryDeduction(+e.target.value)}}
          className={inputStyle}
        />
        <label className={labelStyle}>Description</label>
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={ salaryDeduction .description}
          onChange={(e)=>{setMessage(e.target.value)}}
          className={inputStyle}
        />
        <button type="submit" className={`${buttonStyle} mt-4`}>Submit Deduction</button>
      </form>
      </div>
    </div>
  );
}

export default Payroll;
