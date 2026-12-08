const express = require("express");

const router = express.Router();

const {createAttendance,getAllAttendance,getAttendanceById,updateAttendance,deleteAttendance} = require("../controllers/attendanceController")


router.post("/",createAttendance)
router.get("/",getAllAttendance);
router.get("/:attendanceId",getAttendanceById);
router.put("/:attendanceId",updateAttendance);
router.delete("/:attendanceId",deleteAttendance);

module.exports = router;