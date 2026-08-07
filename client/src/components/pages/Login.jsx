import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import api from "../services/api";
const Login = () => {
    const navigate = useNavigate();
    const[email,setEmail]= useState("");
    const[password,setPassword] = useState("");

    const handleLogin = async()=>{
        try{
            const response = await api.post("/auth/login",{
            email,
            password,
        })
        console.log(response.data);
        localStorage.setItem("token",response.data.token);
        navigate("/dashboard")
        }

        catch(error){
          console.log(error)
        }
     
        
    }
  return (

    <>
    <div className='flex h-screen flex-col gap-8 items-center justify-center bg-yellow-400 '>

      <h1 className='font-extrabold text-4xl text-black'>Attendance Management System</h1>


        <h2 className='font-bold text-3xl text-black'>Welcome Back!</h2>


          <h3 className='font-extrabold text-2xl text-black'>Login to Continue</h3>

      <input type="email" className='px-6 py-2 border-2  rounded-full' placeholder='Enter your email' onChange={(e)=>setEmail(e.target.value)} value={email} />
      <input type="password" className='px-6 py-2 border-2 rounded-full' placeholder='Enter your password' onChange={(e)=>setPassword(e.target.value)} value={password} />
      <button className='px-2 py-4 bg-purple-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       onClick={handleLogin}>Login</button>
    </div>
    </>
    
  )
}

export default Login