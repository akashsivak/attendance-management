import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
const Dashboard = () => {
const navigate = useNavigate();

  
const handleLogout = ()=>{
 
  localStorage.removeItem("token")
  navigate("/login")
   
}

  return (
    <>
     <div className='flex h-screen flex-col gap-8 items-center justify-center bg-yellow-400'>
       

       
     <h1 className='text-4xl font-extrabold font-black'>Welcome Back!</h1>
     <h1 className='text-3xl font-extrabold font-black'>Dashboard</h1>


      <button onClick={()=>navigate("/students")} className='px-4 py-4 bg-purple-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Students</button>

      <button onClick={()=>navigate("/teachers")} className='px-4 py-4 bg-purple-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
>Teachers</button>

 <button onClick={()=>navigate("/attendance")} className='px-4 py-4 bg-purple-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Attendance</button>

 <button onClick={handleLogout} className='px-4 py-4 bg-yellow-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Logout</button>
     </div>
    
    
    </>
  )
}

export default Dashboard