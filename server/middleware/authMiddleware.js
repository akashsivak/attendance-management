const jwt = require("jsonwebtoken");

const protect = async(req,res,next)=>{
    try{
    const authHeader = req.headers.authorization
    if(!authHeader){
        return res.status(401).json({
            success:false,
            message:"Not token provided"
        })      
    }
     const token = authHeader.split(" ")[1];
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch(error){
        console.error(error);

        return res.status(401).json({
            success:false,
            message:"Not Authorized"
        })

    }

}

module.exports = {protect};