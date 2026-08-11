import React, { useEffect, useState } from 'react'
import api from '../services/api';
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
const Attendance = () => {
  const [attendance,setAttendance] = useState({})
  const [editingAttendance,setEditingAttendance] = useState(null);
  const [searchTerm,setSearchTerm] = useState("");
  const [filterDate,setFilterDate] = useState("");
 

 const fetchStudents = async()=>{
   const response = await api.get("/students")
    return response.data.students
 }
 
 const{
  data:students =[],
  isLoading,
  error,
 }=useQuery({
  queryKey:["students"],
  queryFn:fetchStudents,
 });



 useEffect(()=>{
   
  const attendanceData = {}

  students.forEach((student)=>{
    attendanceData[student._id] = "Present"
  });
  setAttendance(attendanceData);
 },[students])

 

 const handleAttendanceChange = (studentId,status)=>{
        setAttendance({
          ...attendance,
          [studentId]:status
        })
 }

   const queryClient = useQueryClient();
    const addAttendance = async(attendanceData)=>{
    const response = await api.post("/attendance",attendanceData);
    return response.data
    };

    const addAttendanceMutation = useMutation({
      mutationFn:addAttendance,

      onSuccess:()=>{
        queryClient.invalidateQueries({
          queryKey:["attendance"],
        })
      },


      onError:(error)=>{
        console.log(error);
      }
    })
  
 const handleSubmit = async () => {
  if(editingAttendance ===null){

        const attendanceData = Object.entries(attendance).map(([studentId, status]) => {
        return {
            studentId,
            status,
            date: new Date(),
            remarks: "Good Student",
            markedBy: "6a58b266613aacb24d48115b"
        };
    }); 

    addAttendanceMutation.mutate(attendanceData)

  }else{
    const updateBody = {
      status:Object.values(attendance)[0],
      remarks:remarks
    }
    updateAttedanceMutation.mutate({
      attendanceId:editingAttendance,
      updateBody
    })
  }

}
  
const updateAttedance = async({attendanceId,updateBody})=>{
   const response = await api.put(`/attendance/${attendanceId}`,updateBody)
   return response.data;
} 


const updateAttedanceMutation = useMutation({
  mutationFn:updateAttedance,

  onSuccess:()=>{
    queryClient.invalidateQueries({
      queryKey:["attendance"],
    });

    setEditingAttendance(null);
    setAttendance({});
  },

  onError:(error)=>{
    console.log(error)
  }


})

  
  

  const fetchAttendance = async () => {
    console.log("GET API CALLED");

    const response = await api.get("/attendance");

    console.log("GET RESPONSE", response.data);

    return response.data.attendance

 }
 
 const{
  data:attendanceHistory = [],
  isLoading:attendanceLoading,
  error:attendanceError,
 }=useQuery({
  queryKey:["attendance"],
  queryFn:fetchAttendance,
 })
 

  
 const handleAttendanceEdit = async (record)=>{
   setEditingAttendance(record._id); 
   console.log(record);
   console.log(record.studentId);
   console.log("Student ID:", record.studentId._id);
 {  setAttendance(  
    { [record.studentId._id]:record.status
 }
  
   )
   }
 } 

 
 const deleteAttendance = async(attendanceId)=>{
  await api.delete(`/attendance/${attendanceId}`)
 }


 const deleteAttendanceMutation = useMutation({
  mutationFn:deleteAttendance,

    
  onSuccess:()=>{
    queryClient.invalidateQueries({
      queryKey:["attendance"]
    })
  },

  onError:(error)=>{
    console.log(error);
  }

 })



const handleDelete = async (attendanceId)=>{
 const confirmDelete = window.confirm("Are you sure you want to delete this record")
  
 if(!confirmDelete){
  return;
 }
  deleteAttendanceMutation.mutate(attendanceId)
}

 const handleExportPdf = ()=>{
  const pdf = new jsPDF();
  pdf.text("Attendance Report",20,20)
  
  const tableData = reportArray.map((report)=>{
    return  [
      report.studentName,
      report.present,
      report.absent,
      report.late,
          ]
  })


    autoTable(pdf,{
      head:[
        ["Student","Present","Absent","Late"]
      ],
      body:tableData,
    });
    
  pdf.save("Attendance_Report.pdf")
 }
 
 const filterAttendance = attendanceHistory.filter((record)=>{
  if(record.studentId){
return record.studentId.firstName
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

    ||

    record.studentId.lastName
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

    ||

    record.status
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
  }
  return false;
   
 })
  

 const filteredAttendance = attendanceHistory.filter((record)=>{

   if(!filterDate){
    return true;
   }
   return new Date(record.date).toISOString().split("T")[0] === filterDate;
 })
 
 const attendanceReport = filteredAttendance.reduce((acc,record)=>{
  if(!record.studentId){
    return acc;
  }
   if(!(record.studentId._id in acc)){ 
    acc[record.studentId._id] = {
      studentId:record.studentId._id,
      studentName: `${record.studentId.firstName} ${record.studentId.lastName}`,
      present:0,
      absent:0,
      late:0
    } 
  
   }
  if(record.status === "Present"){
    acc[record.studentId._id].present++
  }
  else if(record.status === "Absent"){
    acc[record.studentId._id].absent++
  }
    else if(record.status === "Late"){
    acc[record.studentId._id].late++
    }
     
   return acc;
 },{})

   const reportArray = Object.values(attendanceReport);





  return (
    <>
      
      <div className='bg-purple-400 min-h-screen flex flex-col gap-4 w-full justify-center items-center'>

        <h1 className='text-4xl font-black font-extrabold mt-10'>Student Attendance</h1>


      


        <table className='bg-white  '>
         <thead className='border-2'>
          <tr className='p-8'>
            <th className='p-3 border-2'>ID</th>
             <th className='p-3 border-2'>Name</th>
              <th className='p-3 border-2'>Present</th>
               <th className='p-3 border-2'>Absent</th>
                <th className='p-3 border-2'>Late</th>
          </tr>
         </thead>

         <tbody className='border-2'>
          {students.map((student)=>(
          <tr key={student._id}>
             <td className='p-3 border-2'>{student.studentId}</td>
             <td className='p-3 border-2'>{student.firstName}</td>
             <td className='p-3 border-2'> <input type="radio" name={student.studentId} onChange={()=>handleAttendanceChange(student._id,"Present")} checked={attendance[student._id] === "Present"} /></td> 
             <td className='p-3 border-2'><input type="radio" name={student.studentId}  onChange={()=>handleAttendanceChange(student._id,"Absent")} checked={attendance[student._id] === "Absent"} /></td> 
               <td className='p-3 border-2'> <input type="radio" name={student.studentId}  onChange={()=>handleAttendanceChange(student._id,"Late")} checked={attendance[student._id] === "Late"} /></td>  
          </tr>
          

          ))}
         </tbody>
     
        </table>
          <button onClick={handleSubmit} className='px-4 py-4 bg-yellow-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >{editingAttendance ? "Update" : "Save"}</button> 

       

        <h1 className='text-4xl font-bold text-black'>Attendance History</h1>

   <input type="text" className='border-2 px-4 py-2 rounded-full bg-white' placeholder='Search by student name' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)}  />
         
         <table className='bg-white'>
              <thead className='p-8 border-2'>
                
                <tr className='p-8'>
                  <th className='p-3 border-2'>Student</th>
                   <th  className='p-3 border-2'>Status</th>
                    <th  className='p-3 border-2'>Date</th>
                     <th  className='p-3 border-2'>Marked By</th>
                      <th  className='p-3 border-2'>Remarks</th>
                      <th  className='p-3 border-2'>Actions</th>
                </tr>
              </thead>
           <tbody className='border-2'>
    {filterAttendance.map((record) => (
        <tr key={record._id}>
            <td className='p-3 border-2'>
                {record.studentId
                    ? `${record.studentId.firstName} ${record.studentId.lastName}`
                    : "Student Deleted"}
            </td>

            <td className='p-3 border-2'>{record.status}</td>

            <td className='p-3 border-2'>{new Date(record.date).toDateString()}</td>

            <td className='p-3 border-2'>
                {record.markedBy
                    ? `${record.markedBy.firstName} ${record.markedBy.lastName}`
                    : "Not Assigned"}
            </td>

            <td className='p-3 border-2'>{record.remarks}</td>
             <td className='p-3 border-2'> {record.studentId ? <button onClick={()=>handleAttendanceEdit(record)} className='px-2 py-2 bg-yellow-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Edit</button> : "N/A" } </td>
        <td className='p-3 border-2'> {record.studentId ? <button onClick={()=>handleDelete(record._id)} className='px-2 py-2 bg-red-600 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full'
       >Delete</button> : "N/A" } </td>
        </tr>
    ))}
</tbody>
        
         </table>

         <h1 className='text-4xl font-bold text-black'>Attendance Report</h1>      
              
              <input type="date" className='bg-white rounded-full border-2 '  value={filterDate} onChange={(e)=>setFilterDate(e.target.value)} />

              
         <table className='bg-white'>
         <thead className='border-2'>
         <tr className='p-8'>
          <th className='border-2 p-3'>Student</th>
           <th className='border-2 p-3'>Present</th>
            <th className='border-2 p-3'>Absent</th>
             <th className='border-2 p-3'>Late</th>
         </tr>
         </thead>

         <tbody className='border-2'>
          <tr>

          </tr>
         </tbody>
          {reportArray.map((report)=>(
          <tr key={report.studentId}>
          <td className='border-2 p-3'> {report.studentName} </td>
          <td className='border-2 p-3'> {report.present} </td>
          <td className='border-2 p-3'> {report.absent} </td>
          <td className='border-2 p-3'> {report.late} </td>

          </tr>


          ))}


         </table> 
         <button className='px-4 py-4 bg-yellow-400 border-2 border-black shadow-[4px_4px_0px_0px_black] hover:translate-x-1 hover:translate-y-1 hover:border-transparent transition-all duration-200 rounded-full' onClick={handleExportPdf}>Export PDF</button>
             
      
        

             
            
          

      </div>


    </>
  )
}

export default Attendance