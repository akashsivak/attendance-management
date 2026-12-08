const mongoose = require("mongoose")

const studentSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    studentId:{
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
        enum:['Male',"Female","Other"],
        required:true,
    },
    phone:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    class:{
        type:String,
        required:true,
    },
    section:{
        type:String,
        required:true,
        trim:true
    },
    rollNumber:{
        type:Number,
        required:true,
    },
    guardianName:{
        type:String,
        required:true,
        trim:true
    },
    admissionDate:{
        type:Date,
        required:true
    },
    isActive:{
        type:Boolean,
        default:true
    }
},{
    timestamps:true
});

const Student = mongoose.model("Student",studentSchema);
module.exports = Student ;
console.log("Student model loaded");
console.log("Registered models:", mongoose.modelNames());