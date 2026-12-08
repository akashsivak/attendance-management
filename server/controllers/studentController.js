const Student = require("../models/studentModel");
const bcrypt = require("bcryptjs")
const User = require("../models/userModel");

const createStudent = async (req,res)=>{
      try{
 const{studentId,firstName,lastName,gender,phone,class:studentClass,section,rollNumber,guardianName,admissionDate,email,password,}
    = req.body
      
    const existingStudent = await Student.findOne({studentId});
       if(existingStudent){
        return res.status(409).json({
            success:false,
            message:"Id already exists"
        })
       }
        const existingEmail = await User.findOne({email})
        if(existingEmail){
            return res.status(409).json({
                success:false,
                message:"Email already exists"
            })
        }
       
        const hashedPassword = await bcrypt.hash(password,10);

        const user = await User.create({
            name:`${firstName}${lastName}`,
            email,
            password:hashedPassword,
            role:"Student"
        })

        const student = await Student.create({
            studentId,
            firstName,
            lastName,
            gender,
            phone,
            class:studentClass,
            section,
            rollNumber,
            guardianName,
            admissionDate,
            userId:user._id
        })

        return res.status(201).json({
            success:true,
            message:"Student created Successfully",
            student
        })

      }
      catch(error){
       return res.status(500).json({
        success:false,
        message:error.message
       })
      }
   
}

const getStudent = async (req,res)=>{
    try{
        const students = await Student.find();
      if(students.length===0){
        return res.status(200).json({
            success:true,
            students:[]
         
        })
    }
    return res.status(200).json({
            success:true,
            message:"Student Fetched Successfully",
            students
        })
    }
   catch(error){
       return res.status(500).json({
        success:false,
        message:error.message
       })
      }
}

const getStudentById = async (req,res)=>{
    try{
     const studentId = req.params.studentId;
     const student = await Student.findOne({studentId})
     if(!student){
        return res.status(404).json({
            success:false,
            message:"No student Found"
        })
     }
     return res.status(200).json({
        success:true,
        message:"Student fetched successfully",
        student
     })
    }
    catch(error){
       return res.status(500).json({
        success:false,
        message:error.message
       })
      }
}

const updateStudent = async (req,res)=>{
    try{
     const studentId = req.params.studentId;
     const updateData = req.body
     const student = await Student.findOneAndUpdate(
        {studentId},
        updateData,
        {new:true}
     )
    if(!student){
        return res.status(404).json({
            success:false,
            message:"Student not found"
        })
    }
    return res.status(200).json({
        success:true,
        message:"Student updated successfully",
        student
    })

    }
    catch(error){
       return res.status(500).json({
        success:false,
        message:error.message
       })
      }
}

const deleteStudent = async (req,res)=>{
    try{
 const studentId = req.params.studentId
    const student = await Student.findOneAndDelete({studentId});

    if(!student){
        return res.status(404).json({
            success:false,
            message:"Student not found"
        })
    }
    await User.findByIdAndDelete(student.userId)

    return res.status(200).json({
        success:true,
        message:"Student Deleted Successfully"
    })
    }
   catch(error){
       return res.status(500).json({
        success:false,
        message:error.message
       })
      }
}

module.exports = {createStudent,getStudent,getStudentById,updateStudent,deleteStudent};