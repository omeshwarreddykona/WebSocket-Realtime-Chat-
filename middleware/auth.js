import jwt from "jsonwebtoken";

    const verifytoken = (req,res,next)=>{
        const token = req.headers.authorization;

        if(!token){
            return res.status(401).json({success:false,message : "No token"})
        }
        try{
            const decoded = jwt.verify(token,"secret");
            req.user = decoded;
            next();
        }catch(error){
            return res.status(500).json({success:false,message:"token Invalid"})
        }
}

export default verifytoken;