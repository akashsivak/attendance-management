const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const register = async(req,res)=>{

    try{
const{name,email,password,role} = req.body;
    const existingUser = await User.findOne({email});

    if(existingUser){
        return res.status(400).json({
            success:false,
            message:"Email already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password,10)

    const user = await User.create({
        name,
        email,
        password:hashedPassword,
        role
    })
    user.password = undefined;
      return res.status(201).json({
        success:true,
        message:"User created successfully",
        data:user
      })
    }catch(error){
        console.error(error)
        return res.status(500).json({
            success:false,
            message:"Server Error"
        })
    
    }
    
}


const login = async(req,res)=>{
    try{
    const{email,password} = req.body;
    const user = await User.findOne({email})
    if(!user){
        return res.status(401).json({
            success:false,
            message:"Incorrect Email or Password"
        })
    }
    const isMatch = await bcrypt.compare(password,user.password);

    if(!isMatch){
        return res.status(401).json({
            success:false,
            message:"Invalid Email or Password"
        })
    }
     
    const token = jwt.sign(
        {
            id:user._id,
            role:user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn:"1d"
        }     
    )

     user.password = undefined;
     return res.status(200).json({
        success:true,
        message:"Login Successful",
        token,
        data:user
     });

    }
    catch(error){
        console.error(error)
       return res.status(500).json({
        success:false,
        message:"Server Error"
       })
    }
}

module.exports={
    register,
    login
}