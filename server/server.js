const cors = require("cors");
const express = require("express")
const dotenv = require("dotenv")
const authRoutes = require("./routes/authRoutes")
const teacherRoutes = require("./routes/teacherRoutes")
const studentRoutes = require("./routes/studentRoutes")
const attendanceRoutes = require("./routes/attendanceRoutes")
const connectDB = require("./config/db");
dotenv.config();
const PORT = process.env.PORT|| 5000;


const app = express()
app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://attendance-maanagement.netlify.app/"
    ],
    credentials: true,
}));
app.use(express.json());
{/* Middleware */}
app.use("/api/auth",authRoutes);
app.use("/api/teachers",teacherRoutes);
app.use("/api/students",studentRoutes);
app.use("/api/attendance",attendanceRoutes);
connectDB();

app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
});

 