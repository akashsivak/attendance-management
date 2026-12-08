const express = require("express")


const router = express.Router()
const {createTeacher,getAllTeachers,getTeacherById,updateTeacher,deleteTeacher} = require("../controllers/teacherController");
const {protect} = require("../middleware/authMiddleware");
const {authorize} = require("../middleware/roleMiddleware");

router.post("/" ,protect,
    authorize("Admin"),
    createTeacher
);
router.get("/",getAllTeachers);
router.get("/:teacherId",getTeacherById);
router.put("/:teacherId",updateTeacher);
router.delete("/:teacherId",deleteTeacher);


module.exports = router;