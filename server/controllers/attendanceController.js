const mongoose = require("mongoose");

const Attendance = require("../models/attendanceModel");
const Student = require("../models/studentModel");
const User = require("../models/userModel");
console.log(mongoose.modelNames());
const createAttendance = async (req,res)=>{

    console.log(req.body);
    try{
        
   {/* const existingAttendance = await Attendance.findOne({studentId,date})

    if(existingAttendance){
        return res.status(409).json({
            success:false,
            message:"Attendance already exists"
        })
    }
        */}
    
console.log("Before insertMany");

const attendance = await Attendance.insertMany(req.body);

console.log("After insertMany");
    return res.status(201).json({
        success:true,
        message:"Attendance Created Successfully",
        attendance
    })

    }
   catch (error) {
    console.log("ERROR:", error);

    return res.status(500).json({
        success: false,
        message: error.message
    });
}
}

const getAllAttendance = async (req,res)=>{
    try{
    const attendance = await Attendance.find()
    .populate("studentId","firstName lastName")
    .populate("markedBy","firstName lastName");
    console.log("GET CONTROLLER");
console.log(attendance);
    if(attendance.length===0){
        return res.status(200).json({
            success:true,
            message:"No attendance found yet",
            attendance
        })
    }
    return res.status(200).json({
        success:true,
        message:"Attendance fetched Successfully",
        attendance

    })
    }
   catch(error){
     return res.status(500).json({
        success:false,
        message:error.message
     })
    }
}

const getAttendanceById = async (req,res)=>{
    try{
 const attendanceId = req.params.attendanceId;
 const attendance = await Attendance.findById(attendanceId).populate("studentId","firstName lastName")
 .populate("markedBy","firstName lastName")
    if(!attendance){
        return res.status(404).json({
            success:false,
            message:"Cannot fetch Attendance"
        })
    }

    return res.status(200).json({
        success:true,
        message:"Attendance fetched successfully",
        attendance
    })
    }
   catch(error){
     return res.status(500).json({
        success:false,
        message:error.message
     })
    }
}


const updateAttendance =  async (req,res)=>{
    try{
 const attendanceId = req.params.attendanceId
 const updateBody = req.body;
   const attendance = await Attendance.findByIdAndUpdate(
    attendanceId,
    updateBody,
    {new:true}
   );

    if(!attendance){
        return res.status(404).json({
            success:false,
            message:"Cannot update attendance"
        })
    }
    return res.status(200).json({
        success:true,
        message:"Attendance updated successfully",
        attendance
    })
    }
   catch(error){
    console.log(error)
     return res.status(500).json({
        success:false,
        message:error.message
     })
    }
}

const deleteAttendance = async (req,res)=>{
    try{
 const attendanceId = req.params.attendanceId;
    const attendance = await Attendance.findByIdAndDelete(attendanceId);

    if(!attendance){
        return res.status(404).json({
            success:false,
            message:"Cannot delete Attendance"
        })
    }
    return res.status(200).json({
        success:true,
        message:"Attendance deleted successfully"
    })
    }
    catch(error){
     return res.status(500).json({
        success:false,
        message:error.message
     })
    }

}

module.exports = {createAttendance,getAllAttendance,getAttendanceById,updateAttendance,deleteAttendance}