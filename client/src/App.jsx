import React from 'react'
import { Routes, Route } from "react-router-dom";
import Login from './components/pages/Login'
import Dashboard from './components/pages/Dashboard'
import Teachers from './components/pages/Teachers'
import Students from './components/pages/Students'
import Attendance from './components/pages/Attendance'
import ProtectedRoute from './components/ProtectedRoute';
const App = () => {
  return (

    <>
     <div>

   <Routes>

<Route path="/" element={<Login/>} />
<Route path='/dashboard' element={
<ProtectedRoute>
<Dashboard/>
</ProtectedRoute>
  
  }/>
<Route path='/login' element={<Login/>}/>
<Route path='/students' element={<Students/>}/>
<Route path='/teachers' element={<Teachers/>}/>
<Route path='/attendance' element={<Attendance/>}/>

   </Routes>
    </div>
    </>
   
  )
}

export default App