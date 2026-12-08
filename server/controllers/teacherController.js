const Teacher = require("../models/teacherModel")
const User = require("../models/userModel")
const bcrypt = require("bcryptjs");
const createTeacher= async(req,res)=>{
    try{

const{teacherId,firstName,lastName,gender,address,phone,department,subject,qualification,joiningDate,email,password} = req.body;
  const existingTeacher = await Teacher.findOne({teacherId});
  if(existingTeacher){
    return res.status(409).json({
        success:false,
        message:"Id already exist"
    })
  }

   const existingEmail = await User.findOne({email});
    if(existingEmail){
        return res.status(409).json({
            success:false,
            message:"Email already exist"
        })
    }
     
    const hashedPassword = await bcrypt.hash(password,10)
    const user = await User.create({
        name:`${firstName} ${lastName}`,
        email,
        password:hashedPassword,
        role:"Teacher"
    })
    const teacher = await Teacher.create({
        userId:user._id,
        teacherId,
        firstName,
        lastName,
        gender,
        address,
        phone,
        department,
        subject,
        qualification,
        joiningDate
    })
    return res.status(201).json({
        success:true,
        message:"Teacher Created Successfully",
        teacher
    })
    }
    catch(error){
     return res.status(500).json({
        success:false,
        message:error.message
     })
    }
 
}

const getAllTeachers = async(req,res)=>{
try{
const teachers = await Teacher.find()

 if(teachers.length===0){
    return res.status(200).json({
        success:true,
        message:"No teachers found",
        teachers:[]
    })
 }
return res.status(200).json({
    success:true,
    message:"Teachers fetched successfully",
    teachers
})

}
catch(error){
return res.status(500).json({
    success:false,
    message:error.message
})
}
}

const getTeacherById = async(req,res)=>{
    try{
        const teacherId = req.params.teacherId
        const teacher = await Teacher.findOne({
            teacherId
        })
      if(!teacher){
        return res.status(404).json({
            success:false,
            message:" Teacher not found"
        })
      }
      return res.status(200).json({
        success:true,
        message:"Teacher Fetched Successfully",
        teacher
      })
    }
    catch(error){
     return res.status(500).json({
        success:false,
        message:error.message
     })
    }
}

const updateTeacher = async(req,res)=>{
    try{
        const teacherId = req.params.teacherId;
    const updateData = req.body;
   const teacher = await Teacher.findOneAndUpdate(
    {teacherId},
     updateData,
     {new:true}
   )
   if(!teacher){
    return res.status(404).json({
        success:false,
        message:"Teacher not found"
    })
   }
   return res.status(200).json({
    success:true,
    message:"Teacher updated successfully",
    teacher
   })
    }
    catch(error){
     return res.status(500).json({
        success:false,
        message:error.message
     })
    }
}

const deleteTeacher = async(req,res)=>{
    try{
 const teacherId = req.params.teacherId
    const teacher = await Teacher.findOneAndDelete(
        {teacherId},
    )
    if(!teacher){
        return res.status(404).json({
            success:false,
            message:"Teacher not found"
        })
    }

     await User.findByIdAndDelete(teacher.userId)

    return res.status(200).json({
        success:true,
        message:"Teacher deleted successfully"
    })
    }
    catch(error){
  return res.status(500).json({
    success:false,
    message:error.message
  })
    }
   
}

module.exports = {createTeacher,getAllTeachers,getTeacherById,updateTeacher,deleteTeacher};