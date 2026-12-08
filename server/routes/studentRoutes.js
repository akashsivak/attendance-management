const express = require("express");
const router = express.Router();

const{createStudent,getStudent,getStudentById,updateStudent,deleteStudent} = require("../controllers/studentController");


router.post("/",createStudent);
router.get("/",getStudent);
router.get("/:studentId",getStudentById);
router.put("/:studentId",updateStudent);
router.delete("/:studentId",deleteStudent);


module.exports = router;