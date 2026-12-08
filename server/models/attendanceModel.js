const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Student",
        required:true
    },
    date:{
        type:Date,
        required:true
    },
    status:{
        type:String,
        enum:["Present","Absent","Leave","Late"],
        default:"Present",
        required:true,
        trim:true
    },
    remarks:{
        type:String,
        trim:true
    },
    markedBy:{
       type: mongoose.Schema.Types.ObjectId,
       ref:"User",
        required:true
    }
},{
    timestamps:true
});

const Attendance = mongoose.model("Attendance",attendanceSchema)

module.exports = Attendance