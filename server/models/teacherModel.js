const mongoose = require("mongoose");


const teacherSchema = new mongoose.Schema(
    {
     userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
     },
     teacherId:{
        type:String,
        required:true,
        unique:true
     },
     firstName:{
        type:String,
        required:true,
        trim:true
     },
     lastName:{
        type:String,
        required:true,
        trim:true
     },
     gender:{
        type:String,
        enum:["Male","Female","Other"],
        required:true
     },
     address:{
        type:String,
        required:true,
        trim:true
     },
     phone:{
        type:String,
        required:true,
        unique:true
     },
     department:{
        type:String,
        required:true,
        trim:true
     },
     subject:{
        type:String,
        required:true,
        trim:true
     },
     qualification:{
        type:String,
        required:true,
        trim:true
     },
     joiningDate:{
        type:Date,
        required:true
     },
     isActive:{
        type:Boolean,
        default:true
     }
},{
    timestamps:true
})

const Teacher = mongoose.model("Teacher",teacherSchema)
module.exports = Teacher;
