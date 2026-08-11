import React, { useEffect, useState } from 'react'
import api from "../services/api";
import { useQuery,useIsMutating,useQueryClient, useMutation } from '@tanstack/react-query';
const Students = () => {
  const [showform,setShowForm] = useState(false)
  const [isEditing,setIsEditing] = useState(false);
   const initialFormData = {
  studentId:"",
       firstName:"",
       lastName:"",
       gender:"",
       phone:"",
       class:"",
       section:"",
       rollNumber:"",
       guardianName:"",
       admissionDate:"",
       email:"",
     password:"",
  }
  const [formData,setFormData] =  useState (initialFormData)

 
const fetchStudents = async()=>{
      const response = await api.get("/students")
      console.log(response.data)
      return response.data.students
    }

    const{
      data:students = [],
      isLoading,
      error,
    }=useQuery({
      queryKey:["students"],
      queryFn:fetchStudents,
    })

  const handleChange = (event)=>{
   
    const name = event.target.name;
    const value = event.target.value
    setFormData({
      ...formData,
       [name]:value
    })

  }


  const addStudent = async(formData)=>{
    const response = await api.post("/students",formData)
    return response.data
  }
  
    const queryClient = useQueryClient();

   const addStudentMutation = useMutation({
    mutationFn:addStudent,
   
    onSuccess:()=>{
      queryClient.invalidateQueries({
        queryKey:["students"]
      });


 setFormData(initialFormData);
    setShowForm(false);
    setIsEditing(false);

    },
    onError:(error)=>{
    console.log(error)

    }

   })

   const updateStudent = async(formData)=>{
    const response = await api.put(`/students/${formData.studentId}`,formData)
    return response.data
   }

   const updateStudentMutation = useMutation({
    mutationFn:updateStudent,


    onSuccess:()=>{
      queryClient.invalidateQueries({
        queryKey:["students"]
      })
      setFormData(initialFormData)
      setIsEditing(false)
      setShowForm(false);
    },
    onError:(error)=>{
      console.log(error)
    }
   })
 
   const deleteStudent = async(studentId)=>{
    const response = await api.delete(`/students/${studentId}`);
      return response.data;
   }

   const  deleteStudentMutation = useMutation({
    mutationFn:deleteStudent,
   
    onSuccess:()=>{
      queryClient.invalidateQueries({
        queryKey:["students"]
       })
    
    },
    onError:(error)=>{
        console.log(error)
    }


   })



   
  const handleSubmit = async (event)=>{
    event.preventDefault()
    try{
      if(isEditing){
       updateStudentMutation.mutate(formData)
      }else{
          addStudentMutation.mutate(formData);
      }
   
    }
    catch(error){
     console.log(error)
     console.log(error.response)
     console.log(error.response?.data)
    }
  }

  const handleEdit = async (student)=>{
    
    setShowForm(true);
    setFormData(student)
    setIsEditing(true);
  }

  const handleDelete = async (studentId)=>{
            deleteStudentMutation.mutate(studentId)
            await fetchStudents();
  } 

  if(isLoading){
    return <h1>Loading...</h1>
  }

  if(error){
    return <h1>{error.message}</h1>
  }
 

  return (
    <>
    
    <div className='bg-purple-400 min-h-screen w-full flex flex-col  items-center gap-8 p-24'>

   <h1 className='text-4xl font-black font-extrabold'>Students Management</h1>
   
   <div className=' flex  gap-8  items-center'>

    

   
<button onClick={()=>{setShowForm(true);setIsEditing(false)}}  className='px-4 py-4 bg-yellow-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Add Student </button>
       <input type="text" placeholder='Search Student' className='px-1 py-2 border-2 rounded-full' />
       </div>
     

   <div className='bg-white border-2 px-4 py-6 '>
   
   <table className='w-full'>
      <thead className='border-2'>
       <tr >
        <th className='p-3 border-2'>Student ID</th>
        <th className='p-3 border-2'>Name</th>
        <th className='p-3 border-2' >Gender</th>
        <th className='p-3 border-2'>Phone</th>
        <th className='p-3 border-2'>Class</th>
        <th className='p-3 border-2'>Section</th>
          <th className='p-3 border-2'>Roll Number</th>
            <th className='p-3 border-2'>Guardian Name</th>
               <th className='p-3 border-2'>Admission Date</th>
                  <th className='p-3 border-2'>Email</th>
                     <th className='p-3 border-2'>Password</th>
                     <th className='p-3 border-2'>Actions</th>
         
       </tr>
      </thead>

      <tbody className='border-2'>
          
        {students.map((student)=>(
         <tr key={student._id}>
            <td className='p-3 border-2'>{student.studentId}</td>
          <td className='p-3 border-2'>{student.firstName} {student.lastName}</td>
          <td className='p-3 border-2'>{student.gender}</td>
          <td className='p-3 border-2'>{student.phone}</td>
          <td className='p-3 border-2'>{student.class}</td>
             <td className='p-3 border-2'>{student.section}</td>
              <td className='p-3 border-2'>{student.rollNumber}</td>
             <td className='p-3 border-2'>{student.guardianName}</td>
             <td className='p-3 border-2'>{student.admissionDate}</td>
  <td className='p-3 border-2'>{student.email}</td>
  <td className='p-3 border-2'>{student.password}</td>
   <td className='p-3  flex gap-2'><button onClick={()=>handleEdit(student)} className='px-1 py-1 bg-yellow-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Update </button>
        <button onClick={()=>handleDelete(student.studentId)} className='px-1 py-1 bg-red-700 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Delete </button>
       </td>
       
         </tr>
         

        ))}

      </tbody>
     </table>
    
     
   </div>
    

   
    {showform ?
   

 <div className='bg-white w-full max-w-3xl mx-auto p-8 shadow-lg rounded-lg  '>
        <h1 className='text-2xl font-black font-extrabold text-center mb-4'>Add Student

        </h1>
           <form onSubmit={handleSubmit} className='grid grid-cols-2 gap-8 '>
<input className='border border-2   px-2 py-2' type="text" name='studentId' value={formData.studentId} placeholder='Enter Student ID' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='firstName' value={formData.firstName} placeholder='Enter first name' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='lastName' value={formData.lastName} placeholder='Enter last name' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='gender' value={formData.gender} placeholder='Enter gender' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='phone' value={formData.phone} placeholder='Enter Phone' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='class' value={formData.class} placeholder='Enter class' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='section' value={formData.section} placeholder='Enter Section' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="number" name='rollNumber' value={formData.rollNumber} placeholder='Enter roll number' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='guardianName' value={formData.guardianName} placeholder='Enter guardian name' onChange={handleChange} />
    <input className='border border-2  px-2 py-2' type="text" name='admissionDate' value={formData.admissionDate} placeholder='Enter admission date' onChange={handleChange} />
   <input className='border border-2  px-2 py-2' type="email" name='email' value={formData.email} placeholder='Enter email' onChange={handleChange} />
   <input className='border border-2  px-2 py-2' type="password" name='password' value={formData.password} placeholder='Enter password' onChange={handleChange} />
   
   <div className='flex items-center justify-between '>

   <button type='submit'   className='px-1 py-1 bg-yellow-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       > {isEditing ? "Update Student" : "Add Student"} </button>

       <button type='submit' onClick={()=>setShowForm(false)} className='px-1 py-1 bg-red-600 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Cancel </button>
</div>
  </form> 


  
    
      </div>
     :  null}

    
  
  
   </div>

   
    </>
  )
}

export default Students